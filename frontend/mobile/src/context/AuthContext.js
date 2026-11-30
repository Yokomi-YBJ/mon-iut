import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../services/apiClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ─────────────────────────────────────────────────────────────
  // Restauration de session au démarrage
  // ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const loadStoredSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('@mon_iut_user');
        const token = await AsyncStorage.getItem('@mon_iut_access_token');

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));

          try {
            // L'interceptor apiClient gère le refresh auto si le token est expiré
            const res = await apiClient.get('/auth/me');
            if (res.data.success) {
              setUser(res.data.user);
              await AsyncStorage.setItem(
                '@mon_iut_user',
                JSON.stringify(res.data.user)
              );
            }
          } catch (netErr) {
            // Serveur injoignable ou session réellement expirée :
            // on garde l'utilisateur local (mode dégradé offline)
            console.log('[AUTH] /auth/me échoué :', netErr?.message);
          }
        }
      } catch (err) {
        console.log('[AUTH] Erreur lecture session :', err?.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadStoredSession();
  }, []);

  // ─────────────────────────────────────────────────────────────
  // Login mobile — endpoint dédié étudiant
  // ─────────────────────────────────────────────────────────────
  const login = async (matricule, password) => {
    console.log('[AUTH] login() → tentative pour', matricule);

    const response = await apiClient.post('/mobile/login', {
      identifiant: matricule,
      password,
    });

    console.log('[AUTH] login() → réponse', response.status, {
      hasAccessToken: !!response.data.accessToken,
      hasUser: !!response.data.user,
    });

    const { user: userData, accessToken, refreshToken } = response.data;

    if (!accessToken || !userData) {
      throw new Error(
        'Réponse serveur invalide : tokens ou utilisateur manquant.'
      );
    }

    await AsyncStorage.multiSet([
      ['@mon_iut_access_token', accessToken],
      ['@mon_iut_refresh_token', refreshToken || ''],
      ['@mon_iut_user', JSON.stringify(userData)],
    ]);

    setUser(userData);
    return userData;
  };

  // ─────────────────────────────────────────────────────────────
  // Logout
  // ─────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      // Logout côté serveur non bloquant
      await apiClient.post('/auth/logout').catch(() => {});
    } catch (e) {
      // ignore
    }

    try {
      await AsyncStorage.multiRemove([
        '@mon_iut_access_token',
        '@mon_iut_refresh_token',
        '@mon_iut_user',
      ]);
    } catch (e) {
      // ignore
    } finally {
      setUser(null);
    }
  };

  const updateUser = async (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    await AsyncStorage.setItem('@mon_iut_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
  }
  return context;
};

export default AuthContext;
/**
 * Configuration statique de l'API pour l'application Mobile Mon IUT
 * Contrainte : Ne pas utiliser de variables d'environnement dans la partie mobile.
 */

// Basculer facilement entre environnement local et production
const IS_PRODUCTION = false;

// URL de base de l'API Backend Express.js
// - Téléphone physique (même WiFi que le PC) : IP du PC
// - Émulateur Android (Android Studio)         : 10.0.2.2
// - Simulateur iOS                             : localhost
const LOCAL_API_HOST = 'http://192.168.169.88:5000';

const PROD_API_HOST = 'https://mon-iut-api.onrender.com';

// ⚠️ EXPORT NOMMÉ — indispensable pour `import { API_BASE_URL } from '...'`
export const API_BASE_URL = IS_PRODUCTION
  ? `${PROD_API_HOST}/api`
  : `${LOCAL_API_HOST}/api`;

export const API_ENDPOINTS = {
  // Authentification
  login: `${API_BASE_URL}/mobile/login`,
  refresh: `${API_BASE_URL}/auth/refresh`,
  me: `${API_BASE_URL}/auth/me`,
  logout: `${API_BASE_URL}/auth/logout`,

  // Ressources Étudiant
  edt: `${API_BASE_URL}/mobile/edt`,
  docs: `${API_BASE_URL}/mobile/docs`,
  notifications: `${API_BASE_URL}/mobile/notifications`,
  readNotification: (id) => `${API_BASE_URL}/mobile/notifications/${id}/read`,
  notes: `${API_BASE_URL}/mobile/notes`,
  profile: `${API_BASE_URL}/mobile/profile`,
  updatePassword: `${API_BASE_URL}/mobile/update-password`,

  // Racine pour le téléchargement de fichiers statiques
  // ⚠️ Doit pointer vers le MÊME hôte que l'API
  fileBase: IS_PRODUCTION ? `${PROD_API_HOST}/` : `${LOCAL_API_HOST}/`,
};

export default { API_BASE_URL, API_ENDPOINTS };
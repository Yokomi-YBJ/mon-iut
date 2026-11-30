# Mon IUT - Plateforme de Gestion Académique & Administrative Unifiée

Documentation technique et fonctionnelle de référence pour le projet **Mon IUT** (Version 2.0).
Ce document regroupe la présentation générale, l'architecture logicielle full-stack, la structure relationnelle de la base de données, la spécification complète des endpoints de l'API, le fonctionnement des interfaces web et mobile, les règles de sécurité, ainsi que les procédures d'installation locale et de déploiement en production.

---

## Table des Matières

1. [Présentation Générale du Projet](#1-présentation-générale-du-projet)
   - 1.1 [Contexte académique et objectifs](#11-contexte-académique-et-objectifs)
   - 1.2 [Périmètre fonctionnel par rôle utilisateur](#12-périmètre-fonctionnel-par-rôle-utilisateur)
   - 1.3 [Bilan de la refonte v2.0](#13-bilan-de-la-refonte-v20)
2. [Architecture Technique Globale](#2-architecture-technique-globale)
   - 2.1 [Vue d'ensemble du monorepo](#21-vue-densemble-du-monorepo)
   - 2.2 [Technologies et frameworks retenus](#22-technologies-et-frameworks-retenus)
3. [Arborescence Détaillée du Répertoire](#3-arborescence-détaillée-du-répertoire)
4. [Base de Données & Modélisation Relationnelle](#4-base-de-données-modélisation-relationnelle)
   - 4.1 [Structure des tables](#41-structure-des-tables)
   - 4.2 [Schéma relationnel](#42-schéma-relationnel)
   - 4.3 [Mécanisme de ciblage des destinataires](#43-mécanisme-de-ciblage-des-destinataires)
   - 4.4 [Règles métier de calcul des moyennes](#44-règles-métier-de-calcul-des-moyennes)
   - 4.5 [Dualité MySQL local et TiDB Cloud](#45-dualité-mysql-local-et-tidb-cloud)
5. [Backend Express.js Unifié](#5-backend-expressjs-unifié)
   - 5.1 [Point d'entrée unique server.js](#51-point-dentrée-unique-serverjs)
   - 5.2 [Architecture en couches](#52-architecture-en-couches)
   - 5.3 [Gestion globale des erreurs et journalisation](#53-gestion-globale-des-erreurs-et-journalisation)
6. [Sécurité & Modèle d'Autorisation](#6-sécurité-modèle-dautorisation)
   - 6.1 [Hachage bcrypt et migration automatique](#61-hachage-bcrypt-et-migration-automatique)
   - 6.2 [Authentification JWT à double jeton](#62-authentification-jwt-à-double-jeton)
   - 6.3 [Contrôle d'accès basé sur les rôles (RBAC)](#63-contrôle-daccès-basé-sur-les-rôles-rbac)
   - 6.4 [Vérification d'identité et propriété des données](#64-vérification-didentité-et-propriété-des-données)
   - 6.5 [Validation stricte des entrées avec Zod](#65-validation-stricte-des-entrées-avec-zod)
   - 6.6 [En-têtes Helmet, limitation de débit et CORS](#66-en-têtes-helmet-limitation-de-débit-et-cors)
7. [Spécification des Endpoints de l'API REST](#7-spécification-des-endpoints-de-lapi-rest)
   - 7.1 [Authentification (/api/auth)](#71-authentification-apiauth)
   - 7.2 [Structure académique (/api/structure)](#72-structure-académique-apistructure)
   - 7.3 [Espace Administration Web (/api/web/admin)](#73-espace-administration-web-apiwebadmin)
   - 7.4 [Espace Enseignant Web (/api/web/enseignant)](#74-espace-enseignant-web-apiwebenseignant)
   - 7.5 [Espace Responsable Pédagogique Web (/api/web/responsable)](#75-espace-responsable-pédagogique-web-apiwebresponsable)
   - 7.6 [Application Mobile Étudiant (/api/mobile)](#76-application-mobile-étudiant-apimobile)
8. [Refonte du Frontend Web](#8-refonte-du-frontend-web)
   - 8.1 [Palette centralisée issue de l'espace admin d'origine](#81-palette-centralisée-issue-de-lespace-admin-dorigine)
   - 8.2 [Composants réutilisables et accessibilité](#82-composants-réutilisables-et-accessibilité)
   - 8.3 [Règle absolue Zéro Emoji](#83-règle-absolue-zéro-emoji)
   - 8.4 [Client HTTP Axios et intercepteur auto-refresh](#84-client-http-axios-et-intercepteur-auto-refresh)
9. [Refonte de l'Application Mobile](#9-refonte-de-lapplication-mobile)
   - 9.1 [Architecture de navigation unifiée (React Navigation)](#91-architecture-de-navigation-unifiée-react-navigation)
   - 9.2 [Persistance de session locale (AsyncStorage)](#92-persistance-de-session-locale-asyncstorage)
   - 9.3 [Configuration statique sans variables d'environnement](#93-configuration-statique-sans-variables-denvironnement)
   - 9.4 [Écrans et parcours utilisateur](#94-écrans-et-parcours-utilisateur)
10. [Variables d'Environnement](#10-variables-denvironnement)
    - 10.1 [Backend (.env.example)](#101-backend-envexample)
    - 10.2 [Frontend Web (.env.example)](#102-frontend-web-envexample)
    - 10.3 [Mobile : absence de variables d'environnement](#103-mobile-absence-de-variables-denvironnement)
11. [Installation & Lancement en Développement](#11-installation-lancement-en-développement)
    - 11.1 [Prérequis](#111-prérequis)
    - 11.2 [Initialisation de la base de données](#112-initialisation-de-la-base-de-données)
    - 11.3 [Démarrage des services](#113-démarrage-des-services)
    - 11.4 [Comptes de test disponibles](#114-comptes-de-test-disponibles)
12. [Configuration Réseau Mobile en Local](#12-configuration-réseau-mobile-en-local)
13. [Procédures de Déploiement en Production](#13-procédures-de-déploiement-en-production)
    - 13.1 [Base de données sur TiDB Cloud (Serverless)](#131-base-de-données-sur-tidb-cloud-serverless)
    - 13.2 [Backend Express.js sur Render](#132-backend-expressjs-sur-render)
    - 13.3 [Frontend Web sur Vercel](#133-frontend-web-sur-vercel)
    - 13.4 [Application Mobile pour production (EAS / APK)](#134-application-mobile-pour-production-eas-apk)
14. [Tests Automatisés & Contrôle Qualité](#14-tests-automatisés-contrôle-qualité)
15. [Glossaire](#15-glossaire)
16. [Licence & Contributions](#16-licence-contributions)

---

## 1. Présentation Générale du Projet

### 1.1 Contexte académique et objectifs

**Mon IUT** est une plateforme numérique d'information et de gestion académique dédiée à la communauté universitaire de l'Institut Universitaire de Technologie (IUT). 

Le projet répond à la dispersion historique des canaux de communication (affichage papier sur les panneaux d'affichage, groupes informels, listes d'émargement physiques) en fournissant une infrastructure centralisée, sécurisée et pérenne accessible sur deux supports :
- **Une interface Web moderne** dédiée aux administrateurs de la scolarité, aux enseignants et aux responsables pédagogiques.
- **Une application Mobile** installée sur les téléphones des étudiants pour accéder instantanément à leurs emplois du temps, leurs notes d'évaluation, leurs circulaires administratives et leurs supports de cours.

### 1.2 Périmètre fonctionnel par rôle utilisateur

| Rôle | Support | Fonctionnalités principales |
|---|---|---|
| **Administrateur** | Web | Gestion complète du répertoire des étudiants (inscriptions, filtres multi-critères, activation/désactivation), gestion des professeurs et affectation des matières, diffusion générale ou ciblée d'annonces, téléversement de documents officiels (PDF), tableau de bord des statistiques d'effectifs. |
| **Enseignant** | Web | Consultation de la liste des cours affectés, tableau interactif d'émargement et de saisie des évaluations (CC, TP, Synthèse) avec calcul automatique des moyennes pondérées, diffusion de communiqués aux classes d'enseignement, mise à disposition de fiches de TD et supports de cours (PDF). |
| **Responsable Pédagogique** | Web | Supervision globale du département ou de la filière rattachée, suivi nominatif des cohortes d'étudiants par parcours, synthèse des moyennes de promotion et bornes extrêmes par unité d'enseignement, publication des emplois du temps hebdomadaires (EDT), diffusion des circulaires de département. |
| **Étudiant** | Mobile | Authentification sécurisée par matricule, consultation des emplois du temps avec téléchargement pour accès hors-ligne, consultation du relevé de notes semestriel avec moyennes pondérées et statut de validation d'UE, téléchargement de documents administratifs et supports de cours, boîte de réception de notifications avec accusé de lecture, modification du mot de passe. |

### 1.3 Bilan de la refonte v2.0

La version 2.0 opère une mise à niveau complète de l'application :
1. **Élimination intégrale du backend PHP legacy** : Remplacement de l'ensemble des scripts disparates, des requêtes sans préparation et de la coexistence non sécurisée `PDO` / `mysqli` par un backend unique **Express.js**.
2. **Modernisation de l'interface Web** : Passage de pages HTML/CSS statiques avec scripts dispersés à une Single Page Application réactive en **React 18**, **Vite 6** et **Tailwind CSS**.
3. **Harmonisation visuelle stricte** : Centralisation et application de la palette de couleurs officielle extraite de l'espace administration historique, avec respect strict de la **règle Zéro Emoji** (remplacement systématique par des icônes vectorielles SVG soignées).
4. **Refonte de l'application Mobile** : Navigation unifiée avec **React Navigation**, persistance de session locale JWT via `AsyncStorage`, intercepteur Axios avec renouvellement transparent des tokens, et **suppression de toute variable d'environnement** au profit d'une configuration statique centralisée.
5. **Robustesse et sécurité industrielle** : Mots de passe hachés avec `bcrypt`, authentification par jetons JWT (access et refresh), contrôle d'accès basé sur les rôles (RBAC), validation de schéma stricte avec **Zod**, requêtes préparées `mysql2`, en-têtes Helmet, limitation de débit `express-rate-limit`, logger structuré Winston et couverture de tests automatisés avec **Jest** et **Supertest**.

---

## 2. Architecture Technique Globale

### 2.1 Vue d'ensemble du monorepo

Le projet est configuré sous forme de monorepo structuré en deux dossiers principaux : `backend` et `frontend` (subdivisé en `web` et `mobile`).

```
                    +------------------------------------+
                    |        Base de données MySQL        |
                    |   (MySQL local ou TiDB Cloud SSL)  |
                    +-----------------+------------------+
                                      |
                         mysql2/promise (pool)
                                      |
                    +-----------------v------------------+
                    |       Backend Express.js Unique     |
                    |           (backend/server.js)       |
                    |                                    |
                    |  - /api/auth    (JWT & bcrypt)     |
                    |  - /api/structure (Cycles/Filières)|
                    |  - /api/web     (Admin, Prof, Resp)|
                    |  - /api/mobile  (Étudiants)        |
                    |  - /api-docs    (Swagger OpenAPI)  |
                    +--------+------------------+--------+
                             |                  |
               Requêtes CORS |                  | Requêtes HTTP
                 Bearer JWT  |                  | Bearer JWT
                             |                  |
           +-----------------v---+          +---v------------------+
           |    Frontend Web     |          |  Application Mobile  |
           |  (React 18 / Vite)  |          | (React Native / Expo)|
           |                     |          |                      |
           |  - Espace Admin     |          |  - Accueil & Notifs  |
           |  - Espace Prof      |          |  - Planning (EDT)    |
           |  - Espace Resp Péd  |          |  - Relevé de Notes   |
           +---------------------+          |  - Docs & Stages     |
                                            +----------------------+
```

### 2.2 Technologies et frameworks retenus

#### Backend :
- **Node.js** (v20+) et **Express.js** (v4.21+) : Framework serveur unique.
- **mysql2/promise** : Client SQL avec pool de connexions optimisé, requêtes préparées et support natif SSL TLSv1.2.
- **bcrypt** : Algorithme de hachage de mot de passe avec 10 rounds de salage et migration transparente automatique.
- **jsonwebtoken** : Génération et vérification d'access tokens et refresh tokens signés en HS256.
- **zod** : Bibliothèque de validation de schémas déclaratifs pour valider et assainir corps, requêtes et paramètres.
- **helmet** : Sécurisation des en-têtes HTTP contre les attaques XSS, clickjacking, MIME sniffing.
- **cors** : Gestion des règles d'origine avec liste blanche dynamique.
- **express-rate-limit** : Protection contre le déni de service et les attaques par force brute.
- **multer** : Gestion des flux multipart pour le téléversement contrôlé de fichiers PDF.
- **winston & morgan** : Journalisation applicative et traçage des requêtes HTTP.
- **swagger-ui-express** : Documentation interactive OpenAPI 3.0 exposée sur `/api-docs`.
- **jest & supertest** : Suite de tests automatisés unitaires et d'intégration.

#### Frontend Web :
- **React 18** : Bibliothèque d'interface déclarative basée sur les composants.
- **Vite 6** : Outil de build et serveur de développement ultra-rapide.
- **Tailwind CSS 3.4** : Framework utilitaire configuré avec la palette de couleurs officielle de l'IUT.
- **React Router 6** : Routage côté client avec gardes d'authentification (`ProtectedRoute`) et ségrégation des rôles.
- **Axios** : Client HTTP configuré avec intercepteurs pour la transmission du token JWT et la gestion transparente du rafraîchissement 401.
- **Lucide React** : Collection d'icônes vectorielles SVG (garantissant l'absence de tout emoji).

#### Frontend Mobile :
- **React Native 0.81** & **Expo 54** : Écosystème de développement mobile multi-plateforme.
- **React Navigation 7** : Architecture de navigation native unifiée combinant Native Stack et Bottom Tabs.
- **AsyncStorage** : Stockage local chiffré/persistant pour les jetons de session JWT et l'état utilisateur.
- **Expo File System & Sharing** : Téléchargement, mise en cache et consultation des documents PDF académiques.
- **Feather / Vector Icons** : Icônes vectorielles sobres et professionnelles.

---

## 3. Arborescence Détaillée du Répertoire

```
mon-iut/
├── backend/
│   ├── server.js                      # Point d'entrée unique de l'API Express.js
│   ├── package.json                   # Scripts de démarrage, test et dépendances backend
│   ├── .env.example                   # Modèle documenté des variables d'environnement
│   ├── config/
│   │   ├── db.js                      # Pool MySQL/TiDB avec détection SSL automatique
│   │   ├── jwt.js                     # Signatures et validation des tokens JWT
│   │   ├── cors.js                    # Origines autorisées (Vite local, Vercel, Render)
│   │   ├── logger.js                  # Logger Winston (fichiers logs/error.log et console)
│   │   └── swagger.js                 # Documentation OpenAPI 3.0 interactive
│   ├── controllers/
│   │   ├── authController.js          # Connexion unifiée, rafraîchissement, profil me
│   │   └── structureController.js     # Cycles, filières, parcours, matières
│   ├── models/
│   │   ├── adminModel.js              # Accès données admins et métriques globales
│   │   ├── professeurModel.js         # Accès données professeurs et affectations
│   │   ├── etudiantModel.js           # CRUD étudiants et ciblage de cohortes
│   │   ├── structureModel.js          # Arborescence cycles, filières, parcours
│   │   ├── noteModel.js               # Gestion des notes d'évaluation et moyennes
│   │   ├── notificationModel.js       # Annonces, notifications et accusés de lecture
│   │   └── documentModel.js           # Fichiers partagés (EDT, circulaires, cours)
│   ├── routes/
│   │   ├── authRoutes.js              # /api/auth/*
│   │   └── structureRoutes.js         # /api/structure/*
│   ├── middlewares/
│   │   ├── authMiddleware.js          # Validation Bearer token JWT
│   │   ├── roleMiddleware.js          # Contrôle d'accès basé sur les rôles (RBAC)
│   │   ├── ownershipMiddleware.js     # Vérification de l'identité de l'appelant
│   │   ├── validationMiddleware.js    # Validation de schéma Zod
│   │   ├── validators.js              # Schémas Zod des formulaires
│   │   ├── rateLimiter.js             # Limiteurs de débit (auth et global)
│   │   ├── uploadMiddleware.js        # Gestion sécurisée des téléversements PDF (Multer)
│   │   └── errorHandler.js            # Gestionnaire centralisé d'erreurs HTTP
│   ├── services/
│   │   ├── authService.js             # Logique d'authentification et migration bcrypt
│   │   └── distributionService.js     # Distribution ciblée (ALL, CYCLE, FILIERE, PARCOURS)
│   ├── web/
│   │   ├── controllers/
│   │   │   ├── adminController.js     # CRUD étudiants, profs, annonces, documents
│   │   │   ├── enseignantController.js# Matières, saisie de notes, communiqués, cours
│   │   │   └── responsableController.js# Vue département, délibérations, EDT
│   │   └── routes/
│   │       ├── adminRoutes.js         # Routes /api/web/admin/*
│   │       ├── enseignantRoutes.js    # Routes /api/web/enseignant/*
│   │       ├── responsableRoutes.js   # Routes /api/web/responsable/*
│   │       └── index.js               # Montage groupé /api/web
│   ├── mobile/
│   │   ├── controllers/
│   │   │   └── mobileController.js    # Endpoints dédiés à l'application mobile
│   │   └── routes/
│   │       └── mobileRoutes.js        # Montage /api/mobile/*
│   ├── scripts/
│   │   └── init-db.js                 # Initialisation du schéma SQL et amorçage sécurisé
│   ├── tests/
│   │   ├── auth.test.js               # Tests Jest authentification et santé
│   │   ├── student.test.js            # Tests Jest RBAC et validation étudiants
│   │   └── document.test.js           # Tests Jest upload et filtres PDF
│   └── uploads/
│       └── documents/                 # Dossier local de stockage des PDF téléversés
├── frontend/
│   ├── web/                           # Application Web React + Vite + Tailwind CSS
│   │   ├── package.json
│   │   ├── .env.example               # Variable VITE_API_URL
│   │   ├── vite.config.js             # Configuration Vite
│   │   ├── tailwind.config.js         # Palette centralisée de l'espace admin
│   │   ├── postcss.config.js
│   │   ├── index.html
│   │   └── src/
│   │       ├── assets/                # Logo IUT
│   │       ├── theme/colors.js        # Constantes JavaScript de la charte graphique
│   │       ├── api/client.js          # Client Axios avec intercepteur auto-refresh
│   │       ├── context/AuthContext.jsx# État global de session utilisateur
│   │       ├── components/
│   │       │   ├── common/            # Button, Input, Select, Table, Modal, Badge, Card, etc.
│   │       │   └── layout/            # Navbar, PageHeader, ProtectedRoute
│   │       ├── pages/
│   │       │   ├── auth/Login.jsx     # Écran de connexion unifié
│   │       │   ├── admin/             # Dashboard, Étudiants, Professeurs, Annonces, Documents
│   │       │   ├── enseignant/        # Dashboard, SaisieNotes, Communiqués, Documents
│   │       │   └── responsable/       # Dashboard, Suivi, ValidationNotes, EDT, Circulaires
│   │       ├── App.jsx                # Configuration des routes protégées
│   │       ├── main.jsx               # Point de montage DOM
│   │       └── index.css              # Styles globaux et variables CSS de la charte
│   └── mobile/                        # Application Mobile React Native / Expo
│       ├── package.json
│       ├── app.json                   # Métadonnées Expo
│       ├── babel.config.js
│       ├── metro.config.js
│       ├── App.js                     # Racines Context et NavigationContainer
│       ├── index.js                   # Point d'entrée Expo (registerRootComponent)
│       └── src/
│           ├── assets/images/         # Icône et logo mobile
│           ├── config/api.js          # Configuration statique de l'URL API (AUCUN .env)
│           ├── services/apiClient.js  # Intercepteur Axios avec auto-refresh JWT
│           ├── context/AuthContext.js # Persistance de session avec AsyncStorage
│           ├── navigation/
│           │   └── AppNavigator.js    # React Navigation (Stack + Bottom Tabs unifiés)
│           └── screens/
│               ├── auth/LoginScreen.js
│               ├── main/
│               │   ├── AccueilScreen.js
│               │   ├── PlanningScreen.js
│               │   ├── AcademiqueScreen.js
│               │   ├── DocumentsScreen.js
│               │   └── ProfileScreen.js
│               └── details/
│                   ├── NotificationScreen.js
│                   └── NewPasswordScreen.js
├── package.json                       # Scripts globaux d'orchestration du monorepo
├── .gitignore                         # Exclusions Git
├── .prettierrc                        # Configuration de formatage Prettier
├── CONTRIBUTING.md                    # Guide du contributeur
├── PULL_REQUEST_TEMPLATE.md           # Gabarit de Pull Request
├── PULL_REQUEST.md                    # Descriptif de la PR de refonte v2.0
├── bug_report.md                      # Gabarit de signalement de bug
├── feature_request.md                 # Gabarit de proposition de fonctionnalité
└── README.md                          # Ce document
```

---

## 4. Base de Données & Modélisation Relationnelle

La base de données relationnelle s'intitule `mon-iut`. Le schéma est conçu pour assurer une intégrité référentielle stricte avec des clés étrangères et des contraintes d'unicité.

### 4.1 Structure des tables

| Table | Description et Champs Clés |
|---|---|
| `admins` | Comptes administrateurs de l'établissement (`id`, `nom_admin`, `identifiant`, `password`). |
| `professeurs` | Corps enseignant (`id`, `nom_complet`, `identifiant`, `password`, `niveau_responsabilite`, `est_actif`). |
| `cycle` | Niveaux de formation universitaire (`idCycle`, `nomCycle`) : BTS, DUT, LICENCE. |
| `filieres` | Départements d'enseignement (`id_filiere`, `nom_filiere`, `id_cycle`, `id_responsable`). |
| `parcours` | Options de spécialisation rattachées aux filières (`id`, `nom_parcours`, `id_filiere`). |
| `matieres` | Unités d'enseignement (`id`, `code_matiere`, `nom_matiere`, `semestre` [S1 à S6]). |
| `affectations_matieres` | Table de liaison des attributions de cours (`id`, `id_matiere`, `niveau`, `id_filiere`, `id_parcours`, `id_professeur`). |
| `etudiants` | Dossiers étudiants (`id`, `nom`, `prenom`, `matricule`, `password`, `id_parcours`, `niveau`, `idCycle`, `est_actif`). |
| `notes` | Relevés d'évaluations semestrielles (`id`, `id_etudiant`, `id_matiere`, `note_cc`, `note_tp`, `note_synthese`, `semestre`, `date_saisie`). |
| `documents` | Métadonnées des fichiers PDF (`id`, `titre`, `url_fichier`, `type_doc` [EDT, ADMIN, COURS], `cible_type`, `cible_id`, `niveau_cible`, `date_publication`). |
| `document_destinataires` | Table de liaison nominative document-étudiants (`id`, `id_document`, `id_etudiant`). |
| `notifications` | Annonces et communiqués (`id`, `titre`, `contenu`, `type_notif` [INFO, ALERTE, ADMIN], `cible_type`, `cible_id`, `niveau_cible`, `date_envoi`). |
| `notification_destinataires` | Table de liaison nominative notification-étudiants avec accusé de lecture (`id`, `id_notification`, `id_etudiant`, `est_lu`). |

### 4.2 Schéma relationnel

```
+------------+       +-------------+       +------------+       +-------------+
|   cycle    | 1---* |  filieres   | 1---* |  parcours  | 1---* |  etudiants  |
+------------+       +------+------+       +------------+       +------+------+
                            |                                          |
                      id_responsable                                   |
                            |                                          |
                     +------v------+                                   |
                     | professeurs |                                   |
                     +------+------+                                   |
                            |                                          |
                     +------v--------------------+                     |
                     |   affectations_matieres   |                     |
                     +--------------+------------+                     |
                                    |                                  |
                             +------v------+                           |
                             |  matieres   | <-------------------------+ (via notes)
                             +------+------+                           |
                                    |                                  |
                                    +--------------+                   |
                                                   |                   |
                                            +------v------+            |
                                            |    notes    | *----------+
                                            +-------------+            |
                                                                       |
     +--------------------------+          +-------------------------+ |
     |        documents         | 1------* |  document_destinataires | *
     +--------------------------+          +-------------------------+ |
                                                                       |
     +--------------------------+          +-------------------------+ |
     |      notifications       | 1------* |notification_destinataires|*
     +--------------------------+          +-------------------------+
```

### 4.3 Mécanisme de ciblage des destinataires

Lorsqu'une communication ou un document est publié, un algorithme de distribution intelligent résout dynamiquement la cohorte d'étudiants concernée selon deux dimensions :
1. **La granularité de la cible (`cible_type` et `cible_id`)** :
   - `ALL` : Tous les étudiants actifs de l'IUT.
   - `CYCLE` : Tous les étudiants inscrits dans un cycle spécifique (ex : tous les DUT).
   - `FILIERE` : Tous les étudiants des parcours rattachés à une filière (ex : Génie Informatique).
   - `PARCOURS` : Tous les étudiants d'un parcours précis (ex : Génie Logiciel).
   - `ETUDIANT` : Un étudiant unique identifié par son matricule ou son identifiant.
2. **Le filtre de niveau (`niveau_cible`)** :
   - `ALL` : Tous les niveaux de formation (1, 2, 3).
   - `1`, `2` ou `3` : Restreint aux étudiants du niveau sélectionné.

Les identifiants résultants sont enregistrés par insertion par lot dans les tables `document_destinataires` ou `notification_destinataires`, permettant un calcul instantané des taux d'ouverture et de lecture.

### 4.4 Règles métier de calcul des moyennes

Les évaluations académiques se composent de trois notes sur 20 :
- **Note CC** : Contrôle Continu (pondération de 30%)
- **Note TP** : Travaux Pratiques (pondération de 20%)
- **Note Synthèse** : Épreuve finale de Synthèse / Examen (pondération de 50%)

La formule officielle de calcul de la moyenne de l'Unité d'Enseignement (UE) est :
$$\text{Moyenne UE} = (\text{CC} \times 0.3) + (\text{TP} \times 0.2) + (\text{Synthèse} \times 0.5)$$

Une UE est validée dès lors que la moyenne pondérée est supérieure ou égale à **10.00 / 20**.

### 4.5 Dualité MySQL local et TiDB Cloud

Le connecteur de base de données [backend/config/db.js](file:///home/yokomi/mon-iut/backend/config/db.js) gère de manière autonome la dualité environnementale :
- **En développement** : Connexion classique sans chiffrement vers un serveur MySQL local ou MariaDB (XAMPP sur le port 3306).
- **En production** : Détection automatique de **TiDB Cloud** (port 4000) dès que `NODE_ENV=production` ou `DB_SSL=true`. Le pilote active le chiffrement SSL obligatoire (`TLSv1.2`) pour garantir l'intégrité et la confidentialité des échanges avec le cloud sans modification manuelle du code applicatif.

---

## 5. Backend Express.js Unifié

### 5.1 Point d'entrée unique server.js

L'ensemble de l'API est initialisé et géré depuis le fichier unique [backend/server.js](file:///home/yokomi/mon-iut/backend/server.js). Il configure le pipeline de middlewares dans un ordre strict :
1. **Helmet** : Sécurisation des en-têtes HTTP.
2. **CORS** : Filtrage des requêtes par origine autorisée.
3. **Parsers** : Analyse des flux JSON et URL-encodés (taille max 10 Mo).
4. **Morgan / Winston** : Journalisation de chaque requête HTTP entrante.
5. **Static Server** : Distribution des fichiers statiques PDF sur `/uploads`.
6. **Rate Limiting** : Protection globale sur le préfixe `/api`.
7. **Swagger UI** : Documentation interactive sur `/api-docs`.
8. **Health Check** : Endpoint d'observabilité sur `/health`.
9. **Montage des routes** : `/api/auth`, `/api/structure`, `/api/web`, `/api/mobile`.
10. **Gestionnaire 404 & Middleware Global d'Erreurs**.

### 5.2 Architecture en couches

Le code backend respecte une séparation stricte des responsabilités :
- **Routes (`backend/routes/`, `backend/web/routes/`, `backend/mobile/routes/`)** : Définition des endpoints, assignation des middlewares d'authentification, de rôle et de validation.
- **Middlewares (`backend/middlewares/`)** : Contrôle du jeton JWT, vérification des rôles (RBAC), contrôle de propriété des ressources, validation Zod, limitation de débit, téléversement de fichiers et capture des erreurs.
- **Contrôleurs (`backend/controllers/`, `backend/web/controllers/`, `backend/mobile/controllers/`)** : Orchestration de la logique applicative, extraction des paramètres et formulation des réponses HTTP.
- **Services (`backend/services/`)** : Traitement métier indépendant des protocoles de transport (hachage et vérification de mots de passe, algorithmes de distribution ciblée).
- **Modèles (`backend/models/`)** : Requêtes préparées SQL pures garantissant la protection contre les injections SQL.

### 5.3 Gestion globale des erreurs et journalisation

Le middleware [backend/middlewares/errorHandler.js](file:///home/yokomi/mon-iut/backend/middlewares/errorHandler.js) capture l'ensemble des exceptions applicatives :
- Les erreurs de validation Zod retournent un code **400 Bad Request** avec le détail des champs invalides.
- Les erreurs d'authentification et de token JWT retournent un code **401 Unauthorized**.
- Les violations d'accès RBAC ou de propriété retournent un code **403 Forbidden**.
- Les erreurs Multer (dépassement de la taille limite de 15 Mo, format non-PDF) renvoient un code **400 Bad Request**.
- Les erreurs non prévues sont loguées avec leur stacktrace complète via **Winston** dans `logs/error.log` et masquées aux clients en production pour éviter toute divulgation d'informations sensibles.

---

## 6. Sécurité & Modèle d'Autorisation

### 6.1 Hachage bcrypt et migration automatique

Tous les mots de passe sont hachés avec la fonction cryptographique `bcrypt` (10 rounds de salage).
Afin d'assurer une transition fluide depuis la base historique sans bloquer les utilisateurs existants, la fonction `compareAndMigratePassword` dans [backend/services/authService.js](file:///home/yokomi/mon-iut/backend/services/authService.js) réalise une **migration transparente à la volée** :
- Si le mot de passe stocké est un hash bcrypt, il est vérifié classiquement via `bcrypt.compare`.
- Si le mot de passe est encore en clair (hérité de l'ancien système), il est vérifié, puis **automatiquement haché avec bcrypt et mis à jour en base de données** dès la première connexion réussie.

### 6.2 Authentification JWT à double jeton

Le système utilise une stratégie d'authentification sans état (stateless) à deux niveaux :
- **Access Token** : Durée de validité courte (1 heure). Contient les informations de profil indispensables (`id`, `nom`, `role`, `identifiant`, `filiere`, `parcours`, `niveau`).
- **Refresh Token** : Durée de validité longue (7 jours). Conservé de manière sécurisée côté client (`localStorage` en Web, `AsyncStorage` en Mobile). Utilisé pour obtenir un nouvel `accessToken` sans redemander la saisie des identifiants.

### 6.3 Contrôle d'accès basé sur les rôles (RBAC)

Le middleware [backend/middlewares/roleMiddleware.js](file:///home/yokomi/mon-iut/backend/middlewares/roleMiddleware.js) filtre les accès selon 4 rôles hermétiques :
- `admin` : Accès transversal à toute l'administration.
- `responsable` : Accès aux modules de direction de filière et de validation des notes.
- `enseignant` : Accès limité aux matières attribuées, à la saisie de notes et aux cours.
- `etudiant` : Accès aux données pédagogiques et personnelles de l'application mobile.

### 6.4 Vérification d'identité et propriété des données

Le middleware `ownershipMiddleware` inspecte l'identité de l'appelant porteur du token JWT pour interdire formellement toute tentative d'accès ou de modification des ressources appartenant à un autre utilisateur (prévention de l'escalade de privilèges horizontale).

### 6.5 Validation stricte des entrées avec Zod

Toutes les données entrantes font l'objet d'un schéma de validation déclaré dans [backend/middlewares/validators.js](file:///home/yokomi/mon-iut/backend/middlewares/validators.js) :
- `loginSchema` : Non-vacuité des identifiants et assainissement des chaînes.
- `createEtudiantSchema` : Validité du format de matricule, longueur minimale des noms et conformité des niveaux ('1', '2', '3').
- `createProfesseurSchema` : Format email strict pour l'identifiant.
- `saveNotesSchema` : Bornage impératif de chaque note entre 0.00 et 20.00.
- `createNotificationSchema` : Validation des types de ciblage autorisés.

### 6.6 En-têtes Helmet, limitation de débit et CORS

- **Helmet** injecte les en-têtes HTTP sécurisés conformes aux standards OWASP.
- **CORS** autorise sélectivement les origines de développement (`localhost:5173`, `localhost:3000`), les déploiements de prévisualisation Vercel (`*.vercel.app`) et Render (`*.onrender.com`), tout en permettant les requêtes des applications mobiles natives n'ayant pas d'en-tête Origin HTTP.
- **express-rate-limit** impose un quota de 15 requêtes par quart d'heure sur les routes d'authentification pour bloquer les attaques de dictionnaire par force brute.

---

## 7. Spécification des Endpoints de l'API REST

Documentation synthétique des routes disponibles. La documentation interactive est consultable sur `/api-docs`.

### 7.1 Authentification (`/api/auth`)

| Méthode | Route | Rôle requis | Description |
|---|---|---|---|
| `POST` | `/api/auth/login` | Public | Connexion unifiée (Admin, Professeur, Responsable, Étudiant). |
| `POST` | `/api/auth/refresh` | Public | Renouvellement de l'access token à partir d'un refresh token valide. |
| `POST` | `/api/auth/logout` | Authentifié | Déconnexion et invalidation de la session côté client. |
| `GET` | `/api/auth/me` | Authentifié | Profil et autorisations de l'utilisateur porteur du jeton. |
| `POST` | `/api/auth/change-password` | Authentifié | Modification sécurisée du mot de passe avec validation de l'ancien. |

#### Exemple de requête `POST /api/auth/login` :
```json
{
  "identifiant": "admin@iut.cm",
  "password": "admin123"
}
```

#### Exemple de réponse réussie (200 OK) :
```json
{
  "success": true,
  "message": "Connexion réussie.",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "redirectTo": "/admin",
  "user": {
    "id": 1,
    "nom": "Directeur Admin",
    "identifiant": "admin@iut.cm",
    "role": "admin"
  }
}
```

### 7.2 Structure académique (`/api/structure`)

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/structure` | Arborescence complète de l'établissement (cycles, filières, parcours). |
| `GET` | `/api/structure/cycles` | Liste des cycles (BTS, DUT, LICENCE). |
| `GET` | `/api/structure/filieres?cycle=2` | Liste des filières d'un cycle donné. |
| `GET` | `/api/structure/parcours?filiere=3`| Liste des parcours d'une filière donnée. |
| `GET` | `/api/structure/matieres?semestre=S3` | Liste des unités d'enseignement d'un semestre. |

### 7.3 Espace Administration Web (`/api/web/admin`)

*Toutes ces routes nécessitent un token porteur du rôle `admin`.*

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/web/admin/stats` | Métriques KPI globales (étudiants inscrits, actifs, professeurs, docs, annonces). |
| `GET` | `/api/web/admin/etudiants` | Liste filtrée des étudiants (`cycle`, `filiere`, `parcours`, `niveau`, `search`, `actif`). |
| `POST` | `/api/web/admin/etudiants` | Inscription d'un nouvel étudiant avec matricule unique et mot de passe bcrypt. |
| `PUT` | `/api/web/admin/etudiants/:id` | Mise à jour des informations académiques d'un étudiant. |
| `PATCH` | `/api/web/admin/etudiants/:id/toggle-status` | Basculement actif / inactif du compte étudiant. |
| `GET` | `/api/web/admin/professeurs` | Liste du corps professoral et des responsabilités pédagogiques. |
| `POST` | `/api/web/admin/professeurs` | Création d'un compte enseignant ou désignation de responsable. |
| `GET` | `/api/web/admin/professeurs/:id/assignments` | Matières attribuées à un enseignant. |
| `POST` | `/api/web/admin/assignments` | Affectation d'un enseignant à une matière, un niveau et un parcours. |
| `DELETE` | `/api/web/admin/assignments/:id` | Suppression d'une affectation de matière. |
| `GET` | `/api/web/admin/annonces` | Historique des communications avec taux d'ouverture et destinataires. |
| `POST` | `/api/web/admin/annonces` | Publication d'une annonce ciblée (par cycle, filière, parcours ou étudiant). |
| `GET` | `/api/web/admin/documents` | Liste des documents publiés avec statistiques de distribution. |
| `POST` | `/api/web/admin/documents` | Téléversement d'un document PDF avec ciblage de promotion (`multipart/form-data`). |
| `DELETE` | `/api/web/admin/documents/:id` | Suppression d'un document publié. |

### 7.4 Espace Enseignant Web (`/api/web/enseignant`)

*Nécessite le rôle `enseignant` ou `responsable`.*

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/web/enseignant/assignments` | Liste des cours et matières affectés à l'enseignant connecté. |
| `GET` | `/api/web/enseignant/notes?id_matiere=...&id_parcours=...` | Liste d'émargement et notes actuelles des étudiants de la classe. |
| `POST` | `/api/web/enseignant/notes` | Enregistrement par lot des notes (CC, TP, Synthèse) avec validation. |
| `POST` | `/api/web/enseignant/communiques` | Envoi d'un communiqué officiel aux classes affectées. |
| `GET` | `/api/web/enseignant/documents` | Liste des supports de cours mis à disposition par l'enseignant. |
| `POST` | `/api/web/enseignant/documents` | Dépôt d'un polycopié ou d'une fiche de TD en format PDF. |

### 7.5 Espace Responsable Pédagogique Web (`/api/web/responsable`)

*Nécessite le rôle `responsable` (ou `admin`).*

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/web/responsable/overview` | Statistiques du département (effectifs, liste des parcours de formation). |
| `GET` | `/api/web/responsable/etudiants` | Registre nominatif des étudiants de la filière. |
| `GET` | `/api/web/responsable/notes-summary` | Synthèse des moyennes de promotion et notes minimales/maximales par UE. |
| `POST` | `/api/web/responsable/edt` | Téléversement et publication de l'emploi du temps (EDT) pour un parcours. |
| `POST` | `/api/web/responsable/notifications` | Publication d'une circulaire ou note de service de département. |

### 7.6 Application Mobile Étudiant (`/api/mobile`)

| Méthode | Route | Rôle requis | Description |
|---|---|---|---|
| `POST` | `/api/mobile/login` | Public | Authentification directe de l'étudiant avec matricule et mot de passe. |
| `GET` | `/api/mobile/edt` | Étudiant | Emplois du temps ciblant le parcours et le niveau de l'étudiant connecté. |
| `GET` | `/api/mobile/docs` | Étudiant | Documents administratifs et supports de cours destinés à l'étudiant. |
| `GET` | `/api/mobile/notifications` | Étudiant | Boîte de réception des annonces avec statut de lecture (`est_lu`). |
| `PATCH` | `/api/mobile/notifications/:id/read` | Étudiant | Accusé de lecture marquant la notification comme consultée. |
| `GET` | `/api/mobile/notes` | Étudiant | Relevé des évaluations par semestre avec moyennes pondérées. |
| `GET` | `/api/mobile/profile` | Étudiant | Fiche d'identification et situation académique de l'étudiant. |
| `POST` | `/api/mobile/update-password` | Étudiant | Changement autonome du mot de passe étudiant. |

---

## 8. Refonte du Frontend Web

L'application web est hébergée dans le dossier `frontend/web`. Développée en **React 18** sous **Vite 6**, elle remplace l'ancien assemblage de pages PHP hétérogènes par une SPA performante et unifiée.

### 8.1 Palette centralisée issue de l'espace admin d'origine

Les styles et variables CSS sont extraits fidèlement de la charte de l'espace admin historique (`backend_api/Views/admin/css/global.css`) et centralisés dans [frontend/web/tailwind.config.js](file:///home/yokomi/mon-iut/frontend/web/tailwind.config.js) et [frontend/web/src/theme/colors.js](file:///home/yokomi/mon-iut/frontend/web/src/theme/colors.js) :

| Identifiant | Code Hexadécimal | Usage dans l'application |
|---|---|---|
| `iut-orange` | `#f97616` | Boutons d'action prioritaires, soulignement des titres (`.admin-page-title`), badges actifs |
| `iut-orange-hover` | `#e6660b` | État hover des éléments orangés |
| `iut-blue` | `#1e1b4b` | Titres majeurs, boutons secondaires, navigation de tête, texte IUT |
| `iut-blue-hover` | `#312e81` | État hover des éléments bleu marine |
| `iut-bg` | `#f0f0f0` / `#f8fafc` | Fond de page épuré |
| `iut-surface` | `#ffffff` | Cartes, tableaux et formulaires |
| `iut-text-dark` | `#333333` | Corps de texte et étiquettes |
| `iut-text-grey` | `#666666` | Métadonnées et textes secondaires |
| `iut-border` | `#dddddd` / `#e2e8f0` | Lignes de tableaux et séparateurs |
| `iut-success` | `#16a34a` | Statut actif, semestres validés |
| `iut-danger` | `#dc2626` | Alertes d'erreur, suppression, rattrapage |

### 8.2 Composants réutilisables et accessibilité

La bibliothèque de composants (`frontend/web/src/components/common/`) standardise l'expérience utilisateur :
- `Button` : Déclinaisons `primary`, `secondary`, `outline`, `danger`, `ghost` avec états de chargement (`isLoading`) et focus visible.
- `Input` et `Select` : Étiquettes explicites, accessibilité clavier et affichage des messages d'erreur.
- `Table` : Tableau responsive avec en-têtes contrastés, états de survol et affichage des états vides.
- `Modal` : Boîte de dialogue accessible fermable à la touche Échap et au clic extérieur.
- `Badge` : Indicateurs d'état aux contrastes validés.
- `Alert` : Bannières de notification d'information, de succès, d'avertissement et d'erreur.
- `Loader` et `EmptyState` : Rendu des chargements et des collections vides sans aucun emoji.

### 8.3 Règle absolue Zéro Emoji

Conformément aux spécifications, **aucun emoji** n'est présent dans le code source de l'interface (titres, boutons, notifications, messages ou placeholders). Toutes les représentations graphiques s'appuient sur les icônes vectorielles SVG de **Lucide React**.

### 8.4 Client HTTP Axios et intercepteur auto-refresh

Le client HTTP [frontend/web/src/api/client.js](file:///home/yokomi/mon-iut/frontend/web/src/api/client.js) implémente une file d'attente (queue) avec rafraîchissement transparent :
- Chaque requête sortante injecte automatiquement l'en-tête `Authorization: Bearer <accessToken>`.
- En cas de réponse **401 Unauthorized** (expiration du token d'accès), l'intercepteur suspend la requête, contacte `/api/auth/refresh` avec le refresh token stocké, met à jour le token en cache et rejoue automatiquement la requête d'origine sans déconnecter l'utilisateur.

---

## 9. Refonte de l'Application Mobile

L'application mobile réside dans `frontend/mobile`. Elle est conçue sous **React Native** et le runtime **Expo 54**.

### 9.1 Architecture de navigation unifiée (React Navigation)

Le projet abandonne les structures concurrentes au profit d'une **navigation unifiée sous React Navigation** (`@react-navigation/native`) configurée dans [frontend/mobile/src/navigation/AppNavigator.js](file:///home/yokomi/mon-iut/frontend/mobile/src/navigation/AppNavigator.js) :
- **Stack racine (`RootNavigator`)** :
  - Si aucun utilisateur connecté : `LoginScreen`.
  - Si connecté : `MainTabs`, `NotificationScreen` et `NewPasswordScreen`.
- **Barre d'onglets principale (`MainTabs`)** :
  - **Accueil** (icône `home`)
  - **Planning** (icône `calendar`)
  - **Académique** (icône `book-open`)
  - **Docs & Stages** (icône `file-text`)
  - **Profil** (icône `user`)

### 9.2 Persistance de session locale (AsyncStorage)

Le contexte [frontend/mobile/src/context/AuthContext.js](file:///home/yokomi/mon-iut/frontend/mobile/src/context/AuthContext.js) sauvegarde l'état de session dans le stockage persistant `@react-native-async-storage/async-storage` :
- Au lancement de l'application, les tokens et les données de l'étudiant sont automatiquement chargés.
- Une vérification de validité en arrière-plan interroge `/api/auth/me` pour s'assurer que le compte est toujours actif.
- Lors de la déconnexion, les clés de session sont purgées et l'utilisateur est ramené sur l'écran d'authentification.

### 9.3 Configuration statique sans variables d'environnement

Conformément à la contrainte stricte du cahier des charges, **l'application mobile ne dépend d'aucun fichier `.env`**. L'URL de base de l'API est définie statiquement dans [frontend/mobile/src/config/api.js](file:///home/yokomi/mon-iut/frontend/mobile/src/config/api.js) :
```javascript
const IS_PRODUCTION = false;
const LOCAL_API_HOST = 'http://10.0.2.2:5000/api';
const PROD_API_HOST = 'https://mon-iut-api.onrender.com/api';
export const API_BASE_URL = IS_PRODUCTION ? PROD_API_HOST : LOCAL_API_HOST;
```

### 9.4 Écrans et parcours utilisateur

- `LoginScreen.js` : Formulaire sobre d'authentification par matricule avec affichage sécurisé du mot de passe.
- `AccueilScreen.js` : Vue synthétique de l'étudiant, carte de statut, boutons d'accès rapide et dernier communiqué officiel.
- `PlanningScreen.js` : Liste des emplois du temps avec bouton de consultation PDF.
- `AcademiqueScreen.js` : Onglets par semestre, consultation des notes (CC, TP, Synthèse) et calcul instantané de la moyenne semestrielle.
- `DocumentsScreen.js` : Filtre par catégorie (Tous, Administratif, Cours) et téléchargement des documents officiels.
- `ProfileScreen.js` : Récapitulatif du cursus (cycle, filière, parcours, niveau) et accès au changement de mot de passe.
- `NotificationScreen.js` : Liste des annonces reçues avec pastille d'état non lu et marquage interactif.
- `NewPasswordScreen.js` : Formulaire de mise à jour sécurisée du mot de passe.

---

## 10. Variables d'Environnement

Le projet documente ses variables d'environnement exclusivement dans les fichiers `.env.example` dédiés :

### 10.1 Backend (`backend/.env.example`)
```env
# Port d'écoute (Render attribue un port dynamique automatiquement)
PORT=5000
NODE_ENV=development

# Base de données (MySQL local via XAMPP ou TiDB Cloud en production)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=mon-iut
DB_SSL=false

# Clés secrètes JWT (A remplacer impérativement en production)
JWT_SECRET=super_secret_jwt_access_key_change_me_in_production_12345
JWT_REFRESH_SECRET=super_secret_jwt_refresh_key_change_me_in_production_67890
JWT_ACCESS_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d
BCRYPT_ROUNDS=10

# Configuration CORS (origines autorisées séparées par des virgules)
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000,https://mon-iut-web.vercel.app

# Limitation de débit (Rate Limiting)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=200
AUTH_RATE_LIMIT_MAX=15

# Uploads
UPLOAD_DIR=uploads/documents
MAX_FILE_SIZE_MB=15
```

### 10.2 Frontend Web (`frontend/web/.env.example`)
```env
# URL d'accès à l'API Backend Express.js
# En local :
VITE_API_URL=http://localhost:5000/api

# En production sur Vercel :
# VITE_API_URL=https://mon-iut-api.onrender.com/api
```

### 10.3 Mobile : absence de variables d'environnement

L'application mobile n'utilise ni variables d'environnement ni fichier `.env`. Toute modification d'hôte réseau s'effectue dans `frontend/mobile/src/config/api.js`.

---

## 11. Installation & Lancement en Développement

### 11.1 Prérequis
- **Node.js** v20.x ou supérieur
- **npm** v10.x ou supérieur
- Un serveur **MySQL** (ex: via XAMPP, MariaDB local ou conteneur Docker)

### 11.2 Initialisation de la base de données
1. Démarrez votre serveur MySQL local.
2. Créez la base de données :
   ```sql
   CREATE DATABASE `mon-iut` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
   ```
3. Copiez le fichier d'environnement backend :
   ```bash
   cp backend/.env.example backend/.env
   ```
4. Exécutez le script d'initialisation et d'amorçage :
   ```bash
   npm run init-db
   ```
   Ce script crée l'ensemble des 13 tables relationnelles et insère les données de test avec mots de passe chiffrés par bcrypt.

### 11.3 Démarrage des services

Pour un confort optimal, les services se lancent dans trois terminaux distincts :

**Terminal 1 : Backend Express.js**
```bash
npm run dev:backend
# Le serveur écoute sur http://localhost:5000
# Swagger OpenAPI interactif sur http://localhost:5000/api-docs
# Contrôle de santé sur http://localhost:5000/health
```

**Terminal 2 : Frontend Web (React + Vite)**
```bash
cp frontend/web/.env.example frontend/web/.env
npm run dev:web
# L'interface web s'ouvre sur http://localhost:5173
```

**Terminal 3 : Application Mobile (Expo)**
```bash
npm run dev:mobile
# Lance le serveur Metro Bundler pour Expo Go ou émulateur
```

### 11.4 Comptes de test disponibles

| Rôle | Identifiant / Matricule | Mot de passe | Espace attribué |
|---|---|---|---|
| **Administrateur** | `admin@iut.cm` | `admin123` | `/admin` |
| **Responsable Pédagogique (GIN)** | `dassi@gmail.com` | `123456` | `/responsable` |
| **Enseignant** | `kani@gmail.com` | `123456` | `/enseignant` |
| **Étudiant (GLO Niveau 2)** | `24GLO01IU` | `abakar2026` | Application Mobile |
| **Étudiant (IAB Niveau 2)** | `22GLO` | `konai2026` | Application Mobile |
| **Étudiant (GLO Niveau 1)** | `25GLO77IU` | `talla2026` | Application Mobile |

---

## 12. Configuration Réseau Mobile en Local

Pour que l'application mobile puisse contacter le serveur backend Express.js local, ajustez la constante dans [frontend/mobile/src/config/api.js](file:///home/yokomi/mon-iut/frontend/mobile/src/config/api.js) selon votre contexte de test :

1. **Sur Émulateur Android officiel** :
   Utilisez l'adresse de bouclage spécifique Android :
   ```javascript
   const LOCAL_API_HOST = 'http://10.0.2.2:5000/api';
   ```
2. **Sur Simulateur iOS (macOS)** :
   Utilisez localhost :
   ```javascript
   const LOCAL_API_HOST = 'http://localhost:5000/api';
   ```
3. **Sur Appareil Physique (via Expo Go et Wi-Fi)** :
   Le téléphone et l'ordinateur doivent être connectés au même réseau Wi-Fi. Remplacez l'adresse par l'adresse IP locale de votre machine (ex: `192.168.1.45`) :
   ```javascript
   const LOCAL_API_HOST = 'http://192.168.1.45:5000/api';
   ```

---

## 13. Procédures de Déploiement en Production

### 13.1 Base de données sur TiDB Cloud (Serverless)

1. Connectez-vous à la console [TiDB Cloud](https://tidbcloud.com/).
2. Créez un cluster **Serverless** (sélectionnez la région la plus proche de votre backend, par exemple Frankfurt).
3. Cliquez sur **Connect** et sélectionnez le pilote Node.js.
4. Récupérez les informations de connexion : hôte (`gateway01.xxx.tidbcloud.com`), port (`4000`), utilisateur (`xxx.root`), mot de passe.
5. Dans votre environnement local ou CI, définissez temporairement vos variables avec `DB_SSL=true` et exécutez le script d'initialisation :
   ```bash
   npm run init-db
   ```
   Toutes les tables et index seront instantanément déployés sur le cluster cloud.

### 13.2 Backend Express.js sur Render

1. Rendez-vous sur votre tableau de bord [Render](https://render.com/).
2. Cliquez sur **New > Web Service** et associez le dépôt `Yokomi-YBJ/mon-iut`.
3. Renseignez les paramètres essentiels :
   - **Name** : `mon-iut-api`
   - **Root Directory** : `backend`
   - **Environment** : `Node`
   - **Build Command** : `npm install`
   - **Start Command** : `node server.js`
4. Configurez les variables d'environnement dans l'onglet **Environment** :
   - `NODE_ENV` = `production`
   - `DB_HOST` = `<hote_fourni_par_tidb>`
   - `DB_PORT` = `4000`
   - `DB_USER` = `<utilisateur_tidb>`
   - `DB_PASSWORD` = `<mot_de_passe_tidb>`
   - `DB_NAME` = `mon-iut`
   - `DB_SSL` = `true`
   - `JWT_SECRET` = `<chaine_aleatoire_tres_longue>`
   - `JWT_REFRESH_SECRET` = `<seconde_chaine_aleatoire_tres_longue>`
   - `ALLOWED_ORIGINS` = `https://mon-iut-web.vercel.app`
5. Déployez. Render injecte automatiquement la variable `PORT` dynamique lue par `process.env.PORT` dans `server.js`.

### 13.3 Frontend Web sur Vercel

1. Rendez-vous sur la console [Vercel](https://vercel.com/) et importez le dépôt `Yokomi-YBJ/mon-iut`.
2. Configurez les réglages du projet :
   - **Framework Preset** : `Vite`
   - **Root Directory** : `frontend/web`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
3. Dans **Environment Variables**, déclarez la variable d'API :
   - `VITE_API_URL` = `https://mon-iut-api.onrender.com/api`
4. Cliquez sur **Deploy**. L'application est compilée et servie avec mise en cache CDN mondiale.

### 13.4 Application Mobile pour production (EAS / APK)

1. Ouvrez [frontend/mobile/src/config/api.js](file:///home/yokomi/mon-iut/frontend/mobile/src/config/api.js).
2. Passez le drapeau de production à vrai :
   ```javascript
   const IS_PRODUCTION = true;
   const PROD_API_HOST = 'https://mon-iut-api.onrender.com/api';
   ```
3. Depuis le dossier `frontend/mobile`, générez le paquet d'installation Android (APK) :
   ```bash
   cd frontend/mobile
   npx eas build -p android --profile preview
   ```

---

## 14. Tests Automatisés & Contrôle Qualité

Le backend intègre une suite de tests automatisés basée sur **Jest** et **Supertest** garantissant le bon fonctionnement des endpoints critiques :

```bash
npm test
```

### Couverture des tests :
- **tests/auth.test.js** :
  - Endpoint de contrôle de santé `/health`.
  - Rejet des requêtes de login aux corps vides (400 Bad Request).
  - Blocage des tentatives de connexion avec mot de passe erroné (401 Unauthorized).
  - Contrôle d'accès à la route `/api/auth/me` sans token (401) et avec token JWT valide (200 OK).
  - Validation du rafraîchissement de jeton via `/api/auth/refresh`.
- **tests/student.test.js** :
  - Protection de la route `/api/web/admin/etudiants` contre les requêtes anonymes (401).
  - Refus d'accès avec code 403 Forbidden lorsqu'un token étudiant tente d'accéder aux fonctions admin.
  - Validation des contraintes de schéma Zod (rejet des prénoms manquants ou matricules trop courts).
- **tests/document.test.js** :
  - Rejet des téléversements de documents sans fichier joint (400).
  - Rejet des extensions non autorisées (fichiers `.js` ou autres formats non-PDF).

---

## 15. Glossaire

- **BTS** : Brevet de Technicien Supérieur (cycle de formation en 2 ans).
- **DUT** : Diplôme Universitaire de Technologie (cycle de formation en 2 ans).
- **LICENCE** : Licence Technologique / Professionnelle (cycle de formation en 3 ans).
- **Filière** : Département d'enseignement de l'IUT (ex : Génie Informatique, Génie Biologique).
- **Parcours** : Option de spécialisation au sein d'une filière (ex : Génie Logiciel, Réseaux et Télécommunications).
- **UE** : Unité d'Enseignement ou Matière académique.
- **CC** : Contrôle Continu (évaluations continues comptant pour 30% de la moyenne).
- **TP** : Travaux Pratiques (évaluations pratiques comptant pour 20% de la moyenne).
- **Synthèse** : Épreuve finale semestrielle comptant pour 50% de la moyenne d'UE.
- **EDT** : Emploi du Temps hebdomadaire diffusé sous format PDF.
- **RBAC** : Role-Based Access Control (contrôle des accès basé sur les rôles).
- **JWT** : JSON Web Token (jeton d'authentification cryptographiquement signé).
- **SPA** : Single Page Application (application web à page unique).

---

## 16. Licence & Contributions

Le projet **Mon IUT** est distribué sous licence MIT.
Pour contribuer au projet, consultez le document [CONTRIBUTING.md](file:///home/yokomi/mon-iut/CONTRIBUTING.md) et référez-vous au descriptif de Pull Request dans [PULL_REQUEST.md](file:///home/yokomi/mon-iut/PULL_REQUEST.md).

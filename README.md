# Sport Tracker - Stade Toulousain

Une application web React complète pour le suivi de séances de sport personnalisées, développée aux couleurs du Stade Toulousain.

## 🏉 Fonctionnalités

### ✅ Authentification et Profils Utilisateurs
- **Deux profils pré-configurés** : Bastien et Emie
- **Authentification sécurisée** avec mot de passe (1234 pour les deux)
- **Sauvegarde automatique** de la session dans le navigateur
- **Objectifs personnalisés** :
  - Bastien : Prise de masse
  - Emie : Perte de poids, renforcement jambes/genoux/fessiers

### 🏋️‍♂️ Programmes d'Entraînement
- **Programme sur 8 semaines** avec progression automatique
- **3 séances par semaine** de 30-40 minutes chacune
- **Exercices variés** :
  - Renforcement musculaire (haltères, machines)
  - Core (gainage, planche, crunchs)
  - Cardio (tapis, HIIT, vélo)
- **Génération dynamique** des séances selon la progression

### 🎯 Interface et Navigation
- **Navigation intuitive** entre les semaines (boutons Précédente/Suivante)
- **Détails complets** de chaque séance (exercices, séries, répétitions, repos)
- **Suivi de progression** avec barre de progression visuelle
- **Interface responsive** (mobile et desktop)

### 🎨 Design
- **Couleurs du Stade Toulousain** : rouge, noir, blanc
- **Icônes dynamiques** pour chaque type d'exercice
- **Style moderne** avec cartes et transitions fluides
- **Interface claire et lisible**

### 📊 Fonctionnalités de Suivi
- **Marquage des exercices** comme terminés
- **Suivi des séances complétées**
- **Sauvegarde automatique** dans localStorage
- **Persistance des données** entre les sessions

## 🚀 Installation et Utilisation

### Prérequis
- Node.js (version 18+)
- pnpm ou npm

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd sport-tracker

# Installer les dépendances
pnpm install

# Lancer le serveur de développement
pnpm run dev
```

### Utilisation
1. Ouvrir http://localhost:5173 dans votre navigateur
2. Sélectionner un profil (Bastien ou Emie)
3. Entrer le mot de passe : **1234**
4. Naviguer dans votre programme personnalisé

## 📱 Comptes de Test

| Utilisateur | Mot de passe | Objectif |
|------------|--------------|----------|
| Bastien | 1234 | Prise de masse |
| Emie | 1234 | Perte de poids, renforcement jambes/genoux/fessiers |

## 🏗️ Architecture Technique

### Technologies Utilisées
- **React 18** avec hooks et contexte
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants
- **Lucide React** pour les icônes
- **Vite** comme bundler

### Structure du Projet
```
src/
├── components/
│   ├── auth/           # Composants d'authentification
│   ├── program/        # Composants du programme d'entraînement
│   └── ui/            # Composants UI réutilisables
├── contexts/          # Contexte React global
├── data/             # Données des utilisateurs et exercices
└── hooks/            # Hooks personnalisés
```

### Composants Principaux
- **AppContext** : Gestion de l'état global et localStorage
- **LoginScreen** : Écran de connexion avec sélection de profil
- **MainApp** : Interface principale après connexion
- **ProgramOverview** : Vue d'ensemble du programme
- **SessionCard** : Carte de séance avec aperçu
- **SessionDetailsModal** : Détails complets d'une séance

## 🎯 Programmes d'Entraînement

### Programme Bastien (Prise de Masse)
- **Séance 1** : Haut du corps (développé couché, épaules, biceps, triceps)
- **Séance 2** : Bas du corps (squat, soulevé de terre, presse à cuisses)
- **Séance 3** : Full body + cardio (exercices complets + HIIT)

### Programme Emie (Perte de Poids + Renforcement)
- **Séance 1** : Jambes/Fessiers + Cardio (squat, presse, HIIT)
- **Séance 2** : Renforcement genoux + Core (extensions, gainage)
- **Séance 3** : HIIT + Renforcement global (burpees, mountain climbers)

## 🔧 Personnalisation

### Ajouter de Nouveaux Utilisateurs
Modifier le fichier `src/data/users.js` :
```javascript
export const users = {
  nouveauUtilisateur: {
    id: 'nouveauUtilisateur',
    username: 'Nouveau Utilisateur',
    password: 'motdepasse',
    objective: 'Objectif personnalisé',
    currentWeek: 1,
    progress: {}
  }
};
```

### Ajouter de Nouveaux Exercices
Modifier le fichier `src/data/exercises.js` :
```javascript
export const exerciseDatabase = {
  'nouvel_exercice': {
    id: 'nouvel_exercice',
    name: 'Nom de l\'exercice',
    type: 'musculation', // ou 'core' ou 'cardio'
    icon: 'dumbbell',
    description: 'Description de l\'exercice'
  }
};
```

### Modifier les Programmes
Les programmes sont générés dynamiquement dans `src/data/programs.js`. Vous pouvez :
- Modifier les exercices de chaque séance
- Ajuster la progression par semaine
- Changer la durée des séances
- Personnaliser les objectifs

## 🎨 Personnalisation du Design

### Couleurs du Stade Toulousain
Les couleurs sont définies dans les classes Tailwind :
- **Rouge principal** : `bg-red-600`, `text-red-600`, `border-red-600`
- **Rouge clair** : `bg-red-50`, `bg-red-100`
- **Gris** : `bg-gray-100`, `text-gray-600`

### Icônes
Les icônes utilisent Lucide React :
- **Musculation** : `Dumbbell`
- **Cardio** : `Heart`
- **Core** : `Activity`
- **Navigation** : `ChevronLeft`, `ChevronRight`

## 📦 Déploiement

### Build de Production
```bash
pnpm run build
```

### Déploiement
L'application peut être déployée sur :
- Vercel
- Netlify
- GitHub Pages
- Serveur web statique

## 🤝 Contribution

Pour contribuer au projet :
1. Fork le repository
2. Créer une branche feature
3. Commiter les changements
4. Pousser vers la branche
5. Créer une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 🏉 À Propos

Développé avec passion pour le Stade Toulousain, cette application combine technologie moderne et expertise sportive pour offrir une expérience d'entraînement personnalisée et motivante.

**Allez le Stade ! 🔴⚫**



## 🍎 Déploiement sur iOS (via Capacitor)

Pour compiler et exécuter cette application sur un appareil iOS ou un simulateur, vous aurez besoin d'un environnement macOS avec Xcode installé.

1.  **Ouvrir le projet Xcode** :
    Ouvrez le projet Xcode généré par Capacitor. Vous le trouverez dans le dossier `ios/App/App.xcodeproj`.

    ```bash
    open ios/App/App.xcodeproj
    ```

2.  **Configurer la signature de code** :
    Dans Xcode, sélectionnez votre projet dans le navigateur de projet (à gauche). Allez dans l'onglet "Signing & Capabilities" et configurez votre équipe de développement. Si vous n'avez pas de compte développeur Apple, vous pouvez utiliser un compte personnel pour le développement sur votre appareil.

3.  **Sélectionner un appareil ou un simulateur** :
    Dans la barre d'outils de Xcode, choisissez un simulateur iOS ou connectez votre iPhone à votre Mac.

4.  **Compiler et exécuter** :
    Cliquez sur le bouton "Run" (le triangle) dans la barre d'outils de Xcode. Xcode va compiler l'application et la déployer sur le simulateur ou l'appareil sélectionné.

**Note importante** : Pour soumettre l'application à l'App Store, vous devrez avoir un compte développeur Apple payant et suivre les directives de soumission d'Apple.



## 🌐 Déploiement sur Vercel (Solution Gratuite)

Pour déployer votre application sur Vercel et la rendre accessible via une URL publique, suivez ces étapes :

1.  **Créez un compte Vercel** :
    Si vous n'avez pas encore de compte, rendez-vous sur [vercel.com](https://vercel.com/) et inscrivez-vous. Vous pouvez vous connecter directement avec votre compte GitHub, GitLab ou Bitbucket pour une intégration facile.

2.  **Importez votre projet Git** :
    Une fois connecté à Vercel, cliquez sur "New Project". Vercel vous proposera d'importer un dépôt Git. Sélectionnez le dépôt où se trouve votre projet `sport-tracker`.

3.  **Configurez le projet** :
    Vercel détectera automatiquement qu'il s'agit d'une application React/Vite. Assurez-vous que les paramètres de build sont corrects :
    -   **Framework Preset** : `Vite`
    -   **Root Directory** : Laissez vide si votre projet est à la racine du dépôt, sinon spécifiez le chemin vers le dossier `sport-tracker`.
    -   **Build Command** : `pnpm run build` (ou `npm run build` si vous utilisez npm)
    -   **Output Directory** : `dist`

4.  **Déployez !** :
    Cliquez sur "Deploy". Vercel va cloner votre dépôt, exécuter la commande de build, et déployer votre application. Une fois le déploiement terminé, vous recevrez une URL unique pour accéder à votre application.

5.  **Mises à jour automatiques** :
    Chaque fois que vous pousserez des modifications sur la branche principale de votre dépôt Git, Vercel détectera les changements et redéploiera automatiquement votre application. C'est très pratique !

**Conseil** : Vous pouvez ajouter l'URL de votre application Vercel à l'écran d'accueil de votre iPhone pour qu'elle se comporte comme une application native (sans la barre de navigation du navigateur).


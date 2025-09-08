# 🍲 Mes recettes préférées — Angular + NestJS + Auth0

Projet de rattrapage (4 heures) :  
- **Backend** : API NestJS sécurisée (Auth0 JWT)  
- **Frontend** : Angular SPA avec Auth0 (liste publique + ajout protégé)

---

## 🚀 Démarrage rapide

### 1. Cloner le projet
```bash
git clone https://github.com/marioagbidiho/angular-nest-recipes.git
cd angular-nest-recipes
```

### 2. Installer les dépendances
#### Backend (NestJS)
```bash
cd recipes-api
npm install
```

#### Frontend (Angular)
```bash
cd ../recipes-app
npm install
```

---

## 🔑 Configuration Auth0

1. Créer une **API** dans Auth0 :
   - Identifier : `https://recipes-api`
   - Algorithme : RS256

2. Créer une **Application** :
   - Type : **Single Page Application**
   - Récupérer **Domain** et **Client ID**
   - Dans **Settings**, ajouter :
     - Allowed Callback URLs : `http://localhost:4200`
     - Allowed Logout URLs : `http://localhost:4200`
     - Allowed Web Origins : `http://localhost:4200`

3. Autoriser la SPA sur l’API Recipes API (onglet **API Authorization** → Authorize).

---

## ⚙️ Variables d’environnement

### Backend (`recipes-api/.env`)
```env
PORT=3000
AUTH0_DOMAIN=dev-xxxxxx.us.auth0.com
AUTH0_AUDIENCE=https://recipes-api
```

### Frontend (`recipes-app/src/environments/environment.ts`)
```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
  auth: {
    domain: 'dev-xxxxxx.us.auth0.com',
    clientId: 'xxxxxxxxxxxxxxxx',
    audience: 'https://recipes-api'
  }
};
```

---

## ▶️ Lancer le projet

### Backend (API NestJS)
```bash
cd recipes-api
npm run start:dev
# accessible sur http://localhost:3000
```

### Frontend (Angular SPA)
```bash
cd recipes-app
npm start
# accessible sur http://localhost:4200
```

---

## 📚 Fonctionnalités

- **Public** :
  - `GET /recipes` : liste toutes les recettes
  - Vue Angular → liste des recettes (titre + description)

- **Authentifié (Auth0)** :
  - Formulaire visible uniquement connecté
  - `POST /recipes` : ajoute une nouvelle recette  
    → Le champ `author` est rempli automatiquement avec le `sub` Auth0

---

## ✅ Critères d’évaluation couverts

- API NestJS fonctionnelle (GET + POST)
- Auth0 intégré (backend + frontend)
- Angular (liste + ajout)
- Respect de TypeScript (DTO, types)
- Application testable sans bug bloquant
- Code clair et lisible

---

## 🛠️ Dépannage

- **401 au POST** : vérifier `audience` (même valeur côté API, environnement Angular et Auth0) et que la SPA est autorisée sur l’API.  
- **Erreur de login Auth0** : ajouter `http://localhost:4200` dans *Callback URLs*, *Logout URLs*, *Web Origins*.  
- **Pas d’Authorization header** : vérifier `allowedList` dans `main.ts`.

---

👨‍💻 Auteur : *Mario Agbidiho*

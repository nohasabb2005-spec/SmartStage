# SmartStage – Plateforme de Gestion des Offres de Stage

**SmartStage** est une application web full-stack conçue pour faciliter la consultation et la gestion des offres de stage. Elle permet aux utilisateurs de découvrir des opportunités de stage, de rechercher des offres selon différents critères et de consulter leurs informations détaillées.

Ce projet est réalisé dans le cadre du TP **M117 – Architecture Web pour IA**, en Bachelor 2IADS à l'École Supérieure de Technologie de Béni Mellal.

---

## Objectifs du projet

- Développer une application web avec une architecture Frontend / Backend.
- Concevoir une interface utilisateur moderne et responsive.
- Mettre en place une API REST avec NestJS.
- Gérer les données avec MySQL et Prisma ORM.
- Implémenter les opérations CRUD (Create, Read, Update, Delete).
- Connecter le frontend React au backend via des requêtes HTTP.

## Technologies utilisées

| Partie | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, NestJS 11 |
| Base de données | MySQL |
| ORM | Prisma 6 |
| Gestionnaire de paquets | pnpm |
| Outils | VS Code, Postman, XAMPP, Git |

## Architecture du projet

```text
SmartStage/
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Header.jsx
│       │   └── StageCard.jsx
│       ├── data/
│       │   └── stages.js
│       ├── services/
│       │   └── stageService.js
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── prisma/
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── stages/
│   │   │   ├── stages.controller.ts
│   │   │   ├── stages.service.ts
│   │   │   └── stages.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Fonctionnalités

### Frontend
- Affichage des offres de stage.
- Recherche d'offres par titre.
- Filtrage des offres par ville.
- Consultation des détails d'une offre.
- Interface utilisateur responsive.

### Backend
- API REST développée avec NestJS.
- Récupération de toutes les offres.
- Consultation d'une offre par son identifiant.
- Recherche des offres par ville.
- Ajout d'une nouvelle offre.
- Modification d'une offre existante.
- Suppression d'une offre.

## API REST

L'API est accessible à l'adresse `http://localhost:3000`.

| Méthode | Endpoint | Description |
|---|---|---|
| GET | `/stages` | Récupérer toutes les offres |
| GET | `/stages/:id` | Récupérer une offre par ID |
| GET | `/stages/ville/:ville` | Filtrer les offres par ville |
| POST | `/stages` | Ajouter une offre |
| PATCH | `/stages/:id` | Modifier une offre |
| DELETE | `/stages/:id` | Supprimer une offre |

## Installation et configuration

### Prérequis

- Node.js 22 LTS
- pnpm 10
- MySQL
- XAMPP
- Git

### 1. Cloner le projet

```bash
git clone https://github.com/nohasabb2005-spec/SmartStage.git
cd SmartStage
```

### 2. Configurer la base de données

1. Lancer Apache et MySQL depuis XAMPP.
2. Ouvrir phpMyAdmin.
3. Créer une base de données nommée `smartstage`.
4. Configurer `DATABASE_URL` dans `backend/.env`.

```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
```

### 3. Installer et lancer le backend

```bash
cd backend
pnpm install
pnpm exec prisma migrate dev
pnpm run start:dev
```

Backend : `http://localhost:3000`

### 4. Installer et lancer le frontend

Ouvrir un deuxième terminal :

```bash
cd frontend
npm install
npm run dev
```

Frontend : `http://localhost:5173`

## Modèle de données

La table `stages` contient les champs suivants :

| Champ | Type | Description |
|---|---|---|
| id | Int | Identifiant unique |
| titre | String | Intitulé du stage |
| entreprise | String | Nom de l'entreprise |
| ville | String | Ville du stage |
| domaine | String | Domaine d'activité |
| duree | String | Durée du stage |
| description | String | Description du stage |

## Tests

L'API peut être testée avec un navigateur ou un outil comme Postman.

Exemple :

```http
GET http://localhost:3000/stages
```

Cette requête permet de récupérer la liste des offres de stage enregistrées dans la base de données.

## Auteur

**Nouhaila Sabbar**

- Filière : Bachelor 2IADS
- Établissement : École Supérieure de Technologie de Béni Mellal
- Module : M117 – Architecture Web pour IA
- Année universitaire : 2026–2027

## Licence

Projet académique réalisé dans le cadre du TP M117 – Architecture Web pour IA.


# SmartStage

Application Full Stack de gestion des offres de stage.

## Technologies

- React
- Vite
- Tailwind CSS v4
- NestJS 11
- Prisma 6
- MySQL

## Prérequis

- Node.js 22 LTS
- pnpm 10
- XAMPP
- Git

## Installation

### 1. Base de données

Démarrer Apache et MySQL dans XAMPP.

Créer une base de données nommée smartstage.

### 2. Backend

cd backend
pnpm install

Créer le fichier .env à partir de .env.example.

pnpm exec prisma migrate dev
pnpm exec prisma generate

pnpm run start:dev

### 3. Frontend

cd frontend
npm install
npm run dev

## Adresse

Frontend : http://localhost:5173

Backend : http://localhost:3000

## Fonctionnalités

- Consultation des offres
- Recherche par titre
- Filtrage par ville
- Consultation des détails
- Ajout d'offres
- Modification d'offres
- Suppression d'offres

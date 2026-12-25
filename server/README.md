# Smart TUN_MOVE Backend Starter

## Installation
1. Copier `.env.example` vers `.env`.
2. Remplacer `JWT_SECRET` par une clé secrète longue et aléatoire.
3. Vérifier que MongoDB fonctionne et que `MONGO_URI` est correct.
4. Exécuter `npm install`.
5. Exécuter `npm run dev`.

API de test: `GET http://localhost:5000/api/health`

## Important
Ce dépôt est un squelette pédagogique de départ. Les controllers, routes, validations,
paiements, calculs d'itinéraires et autorisations doivent être complétés et testés
avant toute mise en production. La création de compte public attribue volontairement
le rôle passenger; ne jamais autoriser un visiteur à s'inscrire comme admin ou driver.

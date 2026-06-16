# RANDEVOU — Module 3 Gestion des membres

Pilote fonctionnel pour la secrétaire d'une association: gestion des membres, présences, cotisations, contributions, formations, scores automatiques, recommandations, exports Excel et prompts IA.

## Choix techniques

Structure retenue: monorepo simple `frontend` + `backend`. Ce choix sépare clairement l'API REST Express testable via curl/Postman et l'interface React/Vite, tout en gardant un lancement unique avec `npm run dev`. SQLite via Prisma convient au pilote local et pourra migrer vers PostgreSQL en changeant le provider et la chaîne de connexion.

## Prérequis

- Node.js 20+
- npm 10+

## Installation et lancement

```bash
npm install
npm run -w backend prisma:migrate
npm run seed
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- PIN de test: `1234`

## Scripts utiles

```bash
npm run dev      # lance backend + frontend
npm run build    # compile backend + frontend
npm test         # tests unitaires scoring
npm run seed     # recharge les données de démonstration
```

## API REST principale

Toutes les routes `/api/*` exigent une session sauf `POST /api/auth/login`.

- `POST /api/auth/login` avec `{ "pin": "1234" }`
- `POST /api/auth/logout`
- `GET /api/members` avec filtres `statut`, `engagement`, `risque`, `cotisation`, `sexe`, `disponibilite`, `centreInteret`, `search`
- `GET /api/members/:id`
- `POST /api/members`
- `PUT /api/members/:id`
- `DELETE /api/members/:id`
- `GET|POST /api/activities`
- `GET|POST /api/attendance`
- `GET|POST /api/payments`
- `GET|POST /api/contributions`
- `GET|POST /api/trainings`
- `POST /api/scores/recompute`
- `GET /api/recommendations/:memberId`
- `GET /api/exports/members.xlsx`
- `GET /api/exports/attendance.xlsx`
- `GET /api/exports/payments.xlsx`
- `GET /api/exports/engagement.xlsx`
- `GET /api/exports/leadership.xlsx`
- `GET /api/exports/at-risk.xlsx`
- `GET /api/exports/future-leaders.xlsx`
- `GET /api/exports/monthly-report.xlsx`
- `GET /api/ai-prompts/:type` avec types `monthly`, `risk`, `retention`, `whatsapp`, `leaders`, `committee`

## Exemples curl

```bash
curl -i -c cookies.txt -H 'Content-Type: application/json' -d '{"pin":"1234"}' http://localhost:3001/api/auth/login
curl -b cookies.txt http://localhost:3001/api/members
curl -b cookies.txt -o membres.xlsx http://localhost:3001/api/exports/members.xlsx
```

## Fonctionnalités livrées

- Création, modification, suppression et détail membre.
- Saisie des présences, cotisations, contributions et formations.
- Calculs engagement, leadership et risque côté backend après modification.
- Classification automatique avec option de verrouillage manuel `statutVerrouille` via API.
- Exports Excel datés avec en-têtes en français et moyennes.
- Page prompts IA avec avertissement confidentialité et pseudonymisation.
- Seed de 15 membres fictifs variés.

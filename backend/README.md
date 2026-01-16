Backend (Express + Sequelize)

.env.example contains environment variables. Copy to .env and edit.

Install and run:

```
cd backend
npm install
# ensure Postgres running and DATABASE_URL set
npm run dev
```

APIs:
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/stores (authenticated)
- POST /api/ratings (authenticated)
- Admin: /api/admin/* (requires role admin)

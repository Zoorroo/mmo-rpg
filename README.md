# Mini MMORPG API

REST backend for a small MMORPG: players, characters, maps, tiles, spells, and inventories. School project (Node.js).

*FR : API REST d’un mini MMORPG (Express, Sequelize, MySQL, JWT, Swagger, tests Jest).*

## Stack

- **Node.js** + **Express**
- **Sequelize** + **MySQL** (`mysql2`)
- **JWT** (jsonwebtoken) + **bcryptjs**
- **Socket.io** (character module)
- **Swagger UI** at `/api/docs`
- **Jest** + **Supertest**
- **Morgan**, **CORS**, **dotenv**

## Features (implemented in this repo)

Mounted in `app.js`:

- Players: `POST /api/joueurs/register`, `POST /api/joueurs/login`, `GET/PUT/DELETE /api/joueurs/me`
- Characters: list/create/update/delete, plus XP and stats patches; Socket.io hook in the character module
- Character types, spells (including combat-related `lancer` / `finCombat` endpoints), maps, tiles (`cases`), inventories
- Swagger documentation at `/api/docs`
- Seed script (`npm run seed`) and Jest tests for player registration and the seed

Additional modules exist under `module/auth`, `module/role`, and `module/refreshToken` but are **not mounted** on the Express app today. This README only documents the routes that `app.js` actually exposes.

## Screenshots

<!-- Add a capture of Swagger UI at /api/docs. -->

![Swagger UI](docs/screenshot-swagger.png)

## Run locally

Prerequisites: Node.js 18+ and MySQL.

```bash
git clone https://github.com/Zoorroo/mmo-rpg.git
cd mmo-rpg
cp .env.example .env
# set DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET
npm install
npm run seed
npm run dev
```

API: [http://localhost:3000](http://localhost:3000) — docs: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

```bash
npm test
```

## What I learned

- Splitting an Express API into feature modules (routes, controllers, Sequelize models)
- Register/login with hashed passwords and JWT
- Documenting endpoints with OpenAPI/Swagger and covering a slice of the API with Jest
- Using Socket.io next to a REST API

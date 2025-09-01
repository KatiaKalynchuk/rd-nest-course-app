# InstaFriends — Social Network API

## 📌 Overview

InstaFriends is a simple social network API built with **NestJS**, **PostgreSQL**, and **Redis**. The project demonstrates core backend development concepts including authentication, caching, validation, error handling, and containerization.

---

## 🚀 Features

* **NestJS** framework for application structure.
* **PostgreSQL** as the main database.
* **Redis** caching for posts.
* **JWT Authentication** (login → access token).
* **Swagger** for API documentation.
* **Docker Compose** setup with PostgreSQL, Redis, and the API server.
* **Unit & Integration Tests**.

---

## 📂 Entities

* **Users**

    * `email`
    * `passwordHash`
    * `createdAt`
* **Posts**

    * `userId` (FK → Users)
    * `text`
    * `createdAt`

---

## 🔑 Authentication

* **JWT tokens** with expiration.
* Secret stored in `.env`.
* Endpoint for login: `POST /auth/token`.

---

## ⚙️ Environment Variables

A `.env` file is included for reference:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=change_me
JWT_EXPIRES_IN=15m
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_TTL_SECONDS=10000

POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=nestjs
```

---

## 🐳 Running with Docker

1. Clone repository:

   ```bash
   git clone https://github.com/KatiaKalynchuk/rd-nest-course-app
   ```

2. Start services:

   ```bash
   docker-compose up --build
   ```

4. API available at: [http://localhost:3000](http://localhost:3000)

5. Swagger available at: [http://localhost:3000/api](http://localhost:3000/docs)

---

## 📜 Available Scripts

```bash
# Install dependencies
npm install

# Start in dev mode
npm run start:dev

# Start in prod mode
npm run start:prod

# Run tests
npm run test
npm run test:e2e
```
---

## 📜 Endpoints & cURL Examples

### 1. Register User

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email": "thewitcher@test.com", "password": "secret123"}'
```

### 2. Login (Get Token)

```bash
curl -X POST http://localhost:3000/auth/token \
  -H "Content-Type: application/json" \
  -d '{"email": "thewitcher@test.com", "password": "secret123"}'
```

*Response:*

```json
{ "access_token": "<JWT_TOKEN>" }
```

### 3. Create Post (Authenticated)

```bash
curl -X POST http://localhost:3000/posts \
  -H "Authorization: Bearer <JWT_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"text": "You'd better pay up, or the invisible hand of the market will smack you so hard you won't sit down for a week."}'
```

### 4. Get Posts by User ID

```bash
curl -X GET "http://localhost:3000/posts?userId=1" \
  -H "Authorization: Bearer <JWT_TOKEN>"
```
---

## ✅ Evaluation Criteria Mapping

1. **App & Infrastructure** → NestJS, PostgreSQL, Swagger
2. **Entities** → Users & Posts implemented
3. **Auth** → JWT login, secret in `.env`
4. **Operations** → Users CRUD, Posts CRUD
5. **Caching** → Redis for posts with invalidation
6. **Validation & Errors** → 401 & 403 handling
7. **Containers** → Dockerfile + docker-compose
8. **Tests** → Unit & Integration

---

## 📌 Summary

This project (`InstaFriends`) implements a minimal social network backend with authentication, posts, caching, and containerized deployment. It meets the requirements of the **NestJS Course Final Project**.

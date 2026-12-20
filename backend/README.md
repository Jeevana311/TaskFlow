# TaskFlow backend

Spring Boot REST API for the TaskFlow React frontend. The default profile uses MySQL 8+.

## Run locally without installing MySQL

From the repository root in Command Prompt:

```cmd
cd backend
mvn "-Dspring-boot.run.profiles=dev" spring-boot:run
```

The `dev` profile uses a local H2 database at `backend/data/taskflow.mv.db`. It persists between restarts and requires no separate database service. Keep the process running while using the frontend.

## Run with MySQL

Create a MySQL database (the configured URL can create it automatically when the MySQL account has permission):

```sql
CREATE DATABASE taskflow_db;
```

Set `DB_USERNAME` and `DB_PASSWORD` in the environment, then from this directory run:

```cmd
mvn spring-boot:run
```

The schema is managed by Hibernate. `src/main/resources/db/schema.sql` is also provided as a reference/manual setup script.

Set `JWT_SECRET` to a random secret of at least 32 characters outside local development. Never use the development default in a deployed environment.

## API

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/auth/register` | Public | `{ "fullName", "email", "password" }` |
| POST | `/api/auth/login` | Public | `{ "email", "password" }`; returns JWT and user |
| GET | `/api/users/me` | Bearer JWT | Current user |
| GET | `/api/tasks` | Bearer JWT | Current user's tasks |
| GET | `/api/tasks/{id}` | Bearer JWT | One owned task |
| POST | `/api/tasks` | Bearer JWT | Creates a task for current user |
| PUT | `/api/tasks/{id}` | Bearer JWT | Updates an owned task |
| DELETE | `/api/tasks/{id}` | Bearer JWT | Deletes an owned task |
| GET | `/api/tasks/statistics` | Bearer JWT | Current user's task counts |

The frontend's Vite dev server forwards `/api` requests to `http://localhost:8080`.

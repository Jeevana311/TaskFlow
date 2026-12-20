# TaskFlow

TaskFlow is a full-stack student task management application. It helps users plan, organize, and track tasks for college, internships, placements, personal goals, and more.

## Features

- Account registration and login
- JWT-based authentication
- Protected dashboard and profile
- Create, view, edit, and delete tasks
- Search, filter, and sort tasks
- Task categories, priorities, statuses, and deadlines
- Dashboard task statistics and upcoming deadlines
- Per-user task authorization
- Responsive React interface

## Technology

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Axios
- React Router

### Backend

- Java 17+
- Spring Boot 3.5
- Spring Web, Spring Data JPA, Spring Security, and Bean Validation
- JWT authentication
- MySQL 8+ for the default profile
- H2 for local development and tests
- Maven

## Prerequisites

- Node.js and Corepack
- Java 17 or newer
- Maven 3.9+

MySQL 8+ is optional if you use the local H2 development profile.

## Run locally

Start the backend and frontend in two separate terminals. Keep both terminals running.

### 1. Start the backend

In Command Prompt:

```cmd
cd /d path\to\Taskflow\backend
mvn "-Dspring-boot.run.profiles=dev" spring-boot:run
```

The backend listens on `http://localhost:8080`. The `dev` profile uses a local, persistent H2 database at `backend/data/taskflow.mv.db`; no MySQL installation is needed.

### 2. Install and start the frontend

In a second Command Prompt:

```cmd
cd /d path\to\Taskflow
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Open the URL Vite prints in the terminal (normally `http://localhost:8443`). The Vite development server proxies `/api` requests to `http://localhost:8080`.

### 3. Create an account

Open the app, register an account, and sign in. The backend stores a BCrypt password hash, not the original password.

## Run the frontend checks

From the project root:

```cmd
corepack pnpm exec tsc --noEmit
corepack pnpm run build
```

## Run backend tests

From the project root:

```cmd
mvn -f backend\pom.xml test
```

The backend integration tests use an in-memory H2 database and cover registration/login, authentication requirements, and per-user task isolation.

## Use MySQL instead of H2

The backend's default profile uses MySQL. Start MySQL and create the database:

```sql
CREATE DATABASE taskflow_db;
```

In the same Command Prompt where you start the backend, set your database credentials and a private JWT secret:

```cmd
set DB_USERNAME=your_mysql_username
set DB_PASSWORD=your_mysql_password
set JWT_SECRET=replace-this-with-a-random-secret-at-least-32-characters
cd /d path\to\Taskflow\backend
mvn spring-boot:run
```

The default JDBC URL is `jdbc:mysql://localhost:3306/taskflow_db`. You can override it with `DB_URL`. The Hibernate schema is updated automatically; `backend/src/main/resources/db/schema.sql` is provided as a reference/manual setup script.

Do not use the development JWT secret in production. Keep database passwords and signing secrets out of source control. Example backend environment variables are listed in [backend/.env.example](./backend/.env.example); Spring Boot does not load `.env` files automatically, so configure these variables in your shell or deployment environment.

## Frontend configuration

The frontend defaults to the same-origin API path `/api`. During local development, Vite forwards this path to `http://localhost:8080`.

To use another backend in development, set `VITE_BACKEND_URL` before starting Vite. For example, in Command Prompt:

```cmd
set VITE_BACKEND_URL=http://localhost:8090
corepack pnpm dev
```

For a deployed frontend, configure `VITE_API_URL` to the backend API base URL, including `/api`, and configure the backend's `FRONTEND_ORIGINS` to allow the frontend's origin. See [.env.example](./.env.example) for the frontend variables.

## API endpoints

All endpoints are relative to `http://localhost:8080`.

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register with `fullName`, `email`, and `password` |
| `POST` | `/api/auth/login` | Public | Sign in with `email` and `password`; returns a JWT and user |
| `GET` | `/api/users/me` | Bearer token | Get the current user |
| `GET` | `/api/tasks` | Bearer token | List the signed-in user's tasks |
| `GET` | `/api/tasks/{id}` | Bearer token | Get one of the user's tasks |
| `POST` | `/api/tasks` | Bearer token | Create a task |
| `PUT` | `/api/tasks/{id}` | Bearer token | Update one of the user's tasks |
| `DELETE` | `/api/tasks/{id}` | Bearer token | Delete one of the user's tasks |
| `GET` | `/api/tasks/statistics` | Bearer token | Get task counts for the signed-in user |

Protected API requests use this header:

```http
Authorization: Bearer <token>
```

Example task request:

```json
{
  "title": "Prepare assignment",
  "description": "Complete the project report",
  "category": "COLLEGE",
  "priority": "HIGH",
  "status": "PENDING",
  "deadline": "2027-01-15"
}
```

Supported task categories are `INTERNSHIP`, `COLLEGE`, `PLACEMENT`, `PERSONAL`, and `OTHER`. Priorities are `LOW`, `MEDIUM`, and `HIGH`; statuses are `PENDING`, `IN_PROGRESS`, and `COMPLETED`.

## Troubleshooting

- **Registration reports a network/server error:** Confirm the backend is running on port `8080`. Check the backend terminal for errors.
- **MySQL connection fails:** For local use, start with the H2 development command above. For MySQL, confirm the service is running, the database exists, and `DB_USERNAME`/`DB_PASSWORD` are correct.
- **Port 8080 is already in use:** Stop the other service or set a different `PORT` for the backend and update `VITE_BACKEND_URL` to match.
- **A token is rejected:** Sign in again. The frontend clears its saved session when the backend responds that the token is unauthorized.
- **Maven says no POM was found:** Run Maven from the `backend` directory, or use `mvn -f backend\pom.xml ...` from the project root.
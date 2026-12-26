# CandidateDesk

A small candidate management application built as a **modular monolith**: a React frontend, a Java REST API, and PostgreSQL. The assignment requires candidate CRUD, search, multi-criteria filtering, persistence, validation, error handling, automated tests, and short design and AI usage notes.

## Requirements

- Docker Desktop with Docker Compose
- Java 25 and Maven 3.9+ (for running the API outside Docker)
- Node.js 26 LTS and npm (for running the frontend outside Docker)

## Run the complete application

From the repository root:

```powershell
docker compose up --build
```

Open the frontend at <http://localhost:5173>. The API is at <http://localhost:8080/api/candidates>; health is at <http://localhost:8080/actuator/health>. PostgreSQL is available on host port `5433` (mapped to container port `5432`) to avoid colliding with a local PostgreSQL service.

Stop the app with `Ctrl+C`, then run `docker compose down`. To also remove local database data, run `docker compose down -v`.

## Run without Docker

Start PostgreSQL locally and create a database named `candidates`. In `backend`, set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` if your local connection differs from the defaults, then run `mvn spring-boot:run`.

In a second terminal:

```powershell
cd frontend
npm ci
npm run dev
```

## Tests

```powershell
cd backend
mvn test
cd ..\frontend
npm ci
npm run build
```

The candidate API supports `GET /api/candidates?q=java&status=NEW&location=Pune&minExperience=1&maxExperience=6&page=0&size=10`, `GET /api/candidates/{id}`, `POST /api/candidates`, `PUT /api/candidates/{id}`, and `DELETE /api/candidates/{id}`. List results are paginated by the server; page numbering starts at zero.

## Project layout

```text
backend/   Spring Boot REST API, persistence, validation, migrations, tests
frontend/  React single-page application
docs/      Technical/design and AI-assisted development notes
```

See [docs/technical-design.md](docs/technical-design.md) and [docs/ai-usage.md](docs/ai-usage.md). Review and understand all generated code before submission.

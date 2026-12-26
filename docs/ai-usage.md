# AI-assisted development record

This project was developed with OpenAI Codex as an AI coding assistant, as allowed and encouraged by the assignment.

## Where and how AI was used

Codex reviewed the assignment brief, proposed a modular monolith, and drafted the repository structure, candidate API, database migration, React interface, setup documentation, and initial unit tests. The brief asks for one candidate management system and does not require microservices, so a single Spring Boot API was selected to keep local setup and explanation manageable while retaining clear web, service, and persistence layers.

## Validation performed

- `npm install` completed and generated `frontend/package-lock.json`.
- `npm run build` completed successfully for the React frontend.
- Backend tests ran in the Maven Docker image with `mvn -B test`: 3 tests, 0 failures, 0 errors.
- The Compose API health endpoint returned `UP`, the frontend returned HTTP 200, and a temporary create/filter/delete API smoke check passed.

## Changes and recommendations reviewed

The initial frontend dependency proposal had an incompatible React plugin/Vite pairing. The install error was reviewed and the React plugin version was updated to one compatible with Vite 8; the subsequent production build passed. The PostgreSQL 18 Compose volume target was adjusted to match that image's current data directory layout. The first API run showed that Spring Boot 4 needs `spring-boot-starter-flyway` for automatic Flyway integration, so that starter was added and the API then started with the migration applied. A microservice split was not adopted because this brief has one domain and no independent service needs.

Before submission, the candidate should complete a manual review of all generated code, candidate CRUD flows, search/filter behavior, validation, and error handling. Add any additional changes or rejected recommendations made during that review here, and be ready to explain the implementation.

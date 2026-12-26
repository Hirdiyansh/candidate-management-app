# Technical and design notes

## Architecture

The project is a modular monolith with three runtime components: a React web client, one stateless Spring Boot REST API, and PostgreSQL. The API separates HTTP handling, business operations, and persistence. This keeps the candidate feature easy to run and reason about while leaving clear boundaries for future growth. Microservices are not justified by the current single-domain assignment.

## Data and API

`Candidate` stores name, email, phone, current company, role, location, experience, skills, status, and audit timestamps. Email is unique. Flyway owns schema changes so a fresh database is initialized consistently. The API supports paginated listing, free-text search, and filters for status, location, and experience range. Validation errors return field-level messages; missing records return 404 and duplicate email returns 409.

## Security and operations

Inputs are validated at the API boundary and persistence uses parameterized ORM queries. Database credentials are supplied through environment variables. CORS is configured for the local frontend origin. For a real deployment, use managed secrets, HTTPS, authentication/authorization, structured centralized logs, metrics, backups, and rate limits. The local Compose credentials are development-only.

## Growth plan

First measure API latency and database query plans. Add or adjust indexes for actual search/filter patterns, retain server-side pagination, and use connection pooling. Run multiple stateless API instances behind a load balancer and use managed PostgreSQL with backups and read replicas where read volume warrants them. Add caching only for measured hot reads and keep writes authoritative in PostgreSQL. If distinct bounded contexts emerge (for example recruiting workflows or reporting), extract them behind explicit API/event contracts, with independent ownership and deployment. Do not split services before domain and operational needs justify it.

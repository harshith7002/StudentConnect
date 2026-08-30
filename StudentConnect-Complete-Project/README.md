# StudentConnect

A doubt-solving platform: students post questions, teachers answer them, with live video sessions for real-time help. Spring Boot REST API backend + React frontend.

## Why I built it

Wanted to build a real Spring Boot backend from scratch — proper layering (controller/service/repository), JWT auth, JPA relationships — instead of another CRUD tutorial clone, paired with a React frontend that actually consumes it.

## What it does

- Students post doubts; teachers see an unanswered queue and answer them (`DoubtController` / `DoubtService`)
- Students can save/unsave doubts for later
- Teachers and students can schedule sessions with a status lifecycle (`SCHEDULED → IN_PROGRESS → COMPLETED/CANCELLED`)
- JWT-based login/register with role-based users (student/teacher)
- A video-chat component (WebRTC via `simple-peer`) for live sessions

## Architecture

This is a standard two-tier setup, **not** a microservices architecture: one Spring Boot application serving a REST API, and one React SPA consuming it over HTTP. No service mesh, no separate deployable services — a monolithic backend, which is the right amount of architecture for a project this size.

```
backend/    Spring Boot 3.1 (Java 17) — REST API, MySQL via JPA/Hibernate
src/        React 18 SPA — pages, components, API services
```

Backend layering: `controller/` → `service/` → `repository/` (Spring Data JPA) → `model/` (JPA entities), with `security/` handling the JWT filter chain and `config/` holding Spring Security + WebSocket setup.

## Tech stack

**Backend:** Java 17, Spring Boot 3.1.5, Spring Web, Spring Data JPA + Hibernate, Spring Security, JWT (`jjwt`), Spring WebSocket (STOMP/SockJS), MySQL, Lombok, Maven.
**Frontend:** React 18, React Router, Axios, Socket.IO client, `simple-peer` (WebRTC).

## What's actually implemented (and one known gap)

- **Spring Security + JWT**: stateless session policy, a custom `OncePerRequestFilter` that validates the bearer token and populates the security context, BCrypt password hashing, `/api/auth/**` public and everything else authenticated.
- **JPA/Hibernate**: `Doubt` and `Session` entities with `@ManyToOne` relationships to `User` (student and teacher), enum-backed status fields, derived-query repository methods (`findByStudentAndIsSaved`, `findByTeacherAndStatus`, etc.).
- **WebSocket (STOMP)**: `WebSocketConfig` registers a `/ws` SockJS endpoint with a `/topic` message broker, and `WebSocketController` has `@MessageMapping` handlers for call signaling and live doubt updates.
- **Known gap**: the frontend's video-call signaling (`socketService.js`, `VideoChat.jsx`) connects with `socket.io-client`, which is a different protocol from Spring's STOMP/SockJS implementation — they don't currently talk to each other. The REST API (auth, doubts, sessions) works end-to-end; the WebSocket signaling path needs the frontend rewired to a STOMP client (e.g. `@stomp/stompjs`) to actually connect to the backend's `/ws` endpoint.
- No explicit concurrency handling beyond what Spring MVC's per-request threading and JPA give by default — not claiming anything beyond that.

## Running locally

### Backend
```bash
cd backend
# set your MySQL credentials in src/main/resources/application.properties
mvn spring-boot:run
```
Runs on `http://localhost:8080`.

### Frontend
```bash
npm install
npm start
```
Runs on `http://localhost:3000`.

### Database
```sql
CREATE DATABASE studentconnect;
```
Tables are created automatically by Hibernate (`spring.jpa.hibernate.ddl-auto=update`) on first run.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | Auth |
| GET | `/api/auth/me` | Current user |
| GET/POST/PUT/DELETE | `/api/doubts/*` | Doubt CRUD, answer, save |
| GET/POST/PUT | `/api/sessions/*` | Session scheduling and status |
| — | `/ws` | STOMP/SockJS endpoint (see known gap above) |

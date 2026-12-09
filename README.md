# FitProgress

Application web full-stack (mobile-first) de suivi d'entraînement en musculation.

## Stack technique (V1)
- **Backend :** Java 21, Spring Boot 4, Spring Data JPA, Spring Security, Flyway, Maven
- **Frontend :** React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui, TanStack Query, React Router
- **Base de données :** PostgreSQL 16 (Docker Compose)
- **CI/CD :** GitHub Actions

## Démarrage local

### 1. Base de données
``````bash
cp .env.example .env
docker compose up -d
2. Backend
Bash
cd backend
./mvnw spring-boot:run
3. Frontend
Bash
cd frontend
npm install
npm run dev
Documentation
Document de cadrage : docs/cadrage-mvp.md

Contrat d'API : docs/openapi.yaml


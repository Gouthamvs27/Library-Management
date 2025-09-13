# Library Management System

A production-ready Library Management System built with a React + TypeScript frontend (Material UI) and a Node.js + TypeScript backend using Prisma with PostgreSQL. Features include role-based authentication (Admin and Member), full book catalog management, borrowing workflow (request, approve/decline, return, overdue alerts), dashboards, tests, CI/CD, and secure defaults.

This repository is organized as a monorepo workspace with separate frontend and backend packages.

Key features
- JWT authentication with refresh tokens
- Roles: Admin and Member
- Book catalog with search and filter (author, genre, availability)
- Borrowing workflow with notifications for overdue items
- Admin dashboard for CRUD operations and user management
- Member dashboard to view borrowed books, due dates, and request borrows
- Centralized error handling and input validation with Zod
- Logging with Winston
- Tests: Jest, React Testing Library, Supertest
- CI: GitHub Actions for linting, tests, and deploy

Getting started
1. Clone repository
2. Copy environment files
   - cp .env.example .env
   - cp frontend/.env.example frontend/.env
   - cp backend/.env.example backend/.env
3. Start services
   - Using docker-compose (Postgres + Adminer):
     docker-compose up -d
4. Install dependencies and run
   - Root (uses npm workspaces):
     npm install
   - Run development:
     npm run dev
   - Build & production:
     npm run build && npm start

Project structure
- /frontend - React + TypeScript app
- /backend - Express + TypeScript API
- /database - Prisma schema and migration
- /tests - Unit and integration tests
- .github/workflows - CI/CD pipelines

Docs and diagrams
- See docs/architecture.md for sequence diagrams and UML snippets.

Contributing
- Use the develop branch for feature development and open PRs against main.

License
- MIT

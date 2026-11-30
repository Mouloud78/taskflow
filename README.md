# TaskFlow

TaskFlow is a project and task management application designed
to help teams organize projects, manage tasks, collaborate,
and track progress.

## Project Goals

- Manage projects.
- Organize and assign tasks.
- Manage project members.
- Track project progress.
- Provide a dashboard.
- Support role-based access control.

## Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend

- Node.js
- TypeScript
- Fastify
- REST API

### Database

- PostgreSQL
- Prisma ORM

### Testing

- Vitest
- Testing Library
- Playwright

### Infrastructure

- Docker
- Docker Compose
- Git
- GitHub

## Architecture

TaskFlow is organized as a monorepo containing two independent applications and shared infrastructure.

```text
TaskFlow/
├── frontend/
│ └── src/
│ └── app/
├── backend/
│ └── src/
├── docker/
├── .editorconfig
├── .gitignore
└── README.md
```

### Applications

- `frontend/`: Next.js application using React and TypeScript.
- `backend/`: Node.js API using Fastify and TypeScript.

### Infrastructure

- `docker/`: shared infrastructure configuration.
- PostgreSQL: relational database.
- Prisma: database ORM.

### Development Approach

Frontend and backend are developed independently while sharing the same Git repository.

The project is developed incrementally, with an emphasis on maintainability, security, testing, and professional development practices.

## Project Status

Development has not started yet.

The project will be developed incrementally, feature by feature,
with an emphasis on software architecture, maintainability,
security, testing, and professional development practices.

# Backend Developer Internship Assignment

This repository contains a submission-ready internship assignment built with Node.js, Express, MongoDB, and a small Vanilla JS frontend.

The delivered scope matches the assignment brief:

- user registration and login
- JWT-based authentication with bcrypt password hashing
- role-based access control with `admin` and `user`
- one secondary CRUD entity: `projects`
- versioned APIs under `/api/v1`
- Swagger UI and Postman collection
- a basic frontend UI connected to the backend
- a short scalability note

## Project Overview

The backend is organized in a modular Express structure with separate routes, controllers, models, middleware, and docs.  
The frontend is served statically by Express from `public/` and is used to demonstrate the authentication flow and the `projects` CRUD flow required by the assignment.

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- JWT
- bcrypt
- Vanilla JavaScript frontend

## Features Delivered

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/current-user`
- `POST /api/v1/auth/change-password`
- `POST /api/v1/auth/refresh-token`

### Role-Based Access

- `user` can access protected read endpoints
- `admin` can create, update, and delete projects

Users become admin when their email is included in `ADMIN_EMAILS`.

### CRUD Entity

The selected secondary entity for the assignment is `projects`.

- `GET /api/v1/projects`
- `POST /api/v1/projects`
- `GET /api/v1/projects/:projectId`
- `PUT /api/v1/projects/:projectId`
- `DELETE /api/v1/projects/:projectId`

### Frontend Demo

The UI is available at:

- `GET /`

It supports:

- register
- login
- protected session check
- create project
- list projects
- edit project
- delete project
- showing success/error API responses

The frontend uses backend-issued HTTP-only cookies instead of storing JWTs in browser storage.

## API Documentation

- Swagger UI: `GET /api-docs`
- OpenAPI JSON: `GET /api-docs.json`
- Postman collection: [docs/project-assignment.postman_collection.json](/c:/Users/HP/Desktop/STUDY/project-assignment/docs/project-assignment.postman_collection.json)

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create the environment file:

```bash
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Update the values in `.env`

4. Start the server:

```bash
npm run dev
```

5. Open:

- `http://localhost:8000/`
- `http://localhost:8000/api-docs`

## Environment Variables

Required variables:

- `PORT`
- `MONGO_URI`
- `ACCESS_TOKEN_SECRET_KEY`
- `REFRESH_TOKEN_SECRET_KEY`
- `SERVER_URL`
- `CORS_ORIGIN`
- `ADMIN_EMAILS`
- `NODE_ENV`

`ADMIN_EMAILS` controls which users receive the `admin` role at registration time.

Example:

```env
ADMIN_EMAILS=admin@example.com,myadmin@example.com,testadmin@example.com
```

Only emails listed there are created as `admin`. Any other email is registered as `user`.

## Suggested Test Data

Admin register/login:

```json
{
  "fullname": "Admin User",
  "username": "adminuser",
  "email": "admin@example.com",
  "password": "Password123"
}
```

Normal user register/login:

```json
{
  "fullname": "Normal User",
  "username": "normaluser",
  "email": "user@example.com",
  "password": "Password123"
}
```

Project payload:

```json
{
  "name": "Intern Assignment",
  "description": "Project CRUD entity used for internship assignment submission."
}
```

## Quick Verification Checklist

### UI

- register a user
- login successfully
- confirm current user/session is visible
- create a project as admin
- see the project in the list
- update the project
- delete the project
- verify API success/error messages are shown

### Swagger

- register endpoint returns `201`
- login endpoint returns `200`
- current-user returns `200`
- create project returns `201` for admin
- create project returns `403` for normal user

## Scalability Considerations

- Microservices: auth and project modules can be separated into independent services later.
- Caching: Redis can be added for frequently requested project lists, session metadata, and rate limiting.
- Horizontal scaling: the service can be containerized with Docker and scaled behind a load balancer or Kubernetes.
- Database indexing: user email/username and project creator/timestamp indexes are already present and can be extended based on query patterns.

## Submission Notes

- The repository was trimmed to the assignment scope to keep the codebase clean.
- The active modules are auth, projects, health check, docs, and the frontend demo.
- Swagger and Postman are both included because the assignment asks for API documentation.

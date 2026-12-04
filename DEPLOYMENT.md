# Library Management System

## Deployment Guide

This document explains how to configure, build, and deploy the Library Management System.

## 1. Technology Stack

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication

### Frontend
- React
- Vite
- JavaScript
- Axios

## 2. Project Structure

- `api/` - Backend application
- `client/` - Frontend application
- `DEPLOYMENT.md` - Deployment instructions

## 3. Prerequisites

Before running the application, install:

- Node.js
- npm
- PostgreSQL database
- Git
- Visual Studio Code (recommended)

## 4. Backend Setup

1. Open a terminal in the project directory.
2. Navigate to the API folder:

   `cd api`

3. Install backend dependencies:

   `npm install`

4. Configure the database connection using the environment variables in the API configuration.

5. Apply database migrations:

   `npx prisma migrate deploy --config prisma.config.ts`

6. Generate the Prisma Client:

   `npx prisma generate --config prisma.config.ts`

7. Start the backend in development mode:

   `npm run start:dev`

The backend runs on:

`http://localhost:3000`

## 5. Frontend Setup

1. Open a new terminal.
2. Navigate to the client folder:

   `cd client`

3. Install frontend dependencies:

   `npm install`

4. Configure the frontend environment variable:

   `VITE_API_URL=http://localhost:3000`

5. Start the frontend development server:

   `npm run dev`

The frontend runs on:

`http://localhost:5173`

## 6. Build Instructions

### Backend Build

From the `api` directory, run:

`npm run build`

### Frontend Build

From the `client` directory, run:

`npm run build`

Successful builds confirm that the applications compile for production.

## 7. Testing

From the `api` directory, run:

`npm test -- --runInBand`

The backend test suite currently contains:

- 10 passing test suites
- 18 passing tests

These tests cover services, controllers, database service configuration, fine calculation, and book reviews.

## 8. Production Deployment

The application is deployed and accessible online.

### Frontend — Vercel

- Production URL: https://library-management-system-ruby-ten.vercel.app
- Hosting platform: Vercel
- Project: `library-management-system`
- Framework: React with Vite
- Production environment variable: `VITE_API_URL`

### Backend — Render

- API URL: https://library-management-system-6tya.onrender.com
- Hosting platform: Render
- Service: `library-management-system`
- Root directory: `api`
- Build command: `npm ci && npx prisma generate && npm run build`
- Start command: `npx prisma migrate deploy && npm run start:prod`

### Production Database

The backend uses PostgreSQL hosted through Neon. Prisma manages the database schema and migrations.

## 9. Environment Variables

### Backend

Configure these variables in the Render service environment:

- `DATABASE_URL` — PostgreSQL connection URL.
- `DIRECT_URL` — Direct PostgreSQL connection URL for migrations.
- `JWT_SECRET` — Secret used for authentication token signing.

### Frontend

Configure:

- `VITE_API_URL` — Set to `https://library-management-system-6tya.onrender.com`.

Never commit passwords, database credentials, JWT secrets, or other sensitive environment values to GitHub.

## 10. Deployment and Verification Status

The production application has been deployed and manually tested.

- Backend production deployment: Successful.
- Frontend production deployment: Successful.
- Frontend-to-backend API connection: Verified.
- User registration and login: Verified.
- Book catalog and search: Verified.
- Genre filtering: Verified.
- Book details and reviews: Verified.
- Borrow request submission: Verified.
- Reading list add and remove: Verified.
- Study-space booking: Verified.
- Booking conflict prevention: Verified.
- Backend build: Successful.
- Frontend build: Successful.
- Backend tests: 10 suites passed, 18 tests passed.

### Production URLs

- Frontend: https://library-management-system-ruby-ten.vercel.app
- Backend: https://library-management-system-6tya.onrender.com
## 11. Troubleshooting and Issues Resolved

During development and deployment, the following issues were encountered and resolved:

- **Prisma configuration:** Updated the Prisma configuration filename to `prisma.config.ts` and aligned Prisma commands with the Prisma 7 configuration.
- **Backend production startup:** Corrected the production start script to use the generated application entry point at `dist/src/main.js`.
- **Frontend deployment routing:** Configured Vercel rewrites so direct navigation to application routes works correctly.
- **Frontend API connection:** Configured `VITE_API_URL` to point to the deployed Render backend.
- **Environment variable configuration:** Configured the required backend and frontend environment variables on their respective hosting platforms.
- **Booking conflicts:** Implemented backend validation to prevent overlapping confirmed bookings for the same study space.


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

   `npx prisma migrate deploy --config prisma7.config.ts`

6. Generate the Prisma Client:

   `npx prisma generate --config prisma7.config.ts`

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

## 8. Production Deployment Notes

For production deployment:

1. Deploy the NestJS API to a hosting platform that supports Node.js.
2. Deploy the React frontend to a static hosting platform.
3. Configure the production PostgreSQL database.
4. Set the production database connection environment variables.
5. Set the frontend `VITE_API_URL` to the deployed API URL.
6. Configure CORS to allow requests from the deployed frontend domain.
7. Run Prisma migrations against the production database.
8. Build and deploy both applications.

## 9. Environment Variables

### Backend

The backend requires environment variables for:

- Database connection
- JWT authentication secret
- Application port

### Frontend

The frontend requires:

- `VITE_API_URL` - Backend API address

Do not commit passwords, database credentials, or JWT secrets to GitHub.

## 10. Current Deployment Status

The application has been tested locally.

- Backend build: Successful
- Frontend build: Successful
- Backend tests: 10 suites passed, 18 tests passed
- Book reviews and star ratings: Manually tested successfully

Live production deployment is not yet documented as completed.

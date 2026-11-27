# Library Management System

A Library Management API built with NestJS, Prisma ORM 7, TypeScript and PostgreSQL.

## Technologies
- NestJS 12
- Prisma ORM 7
- PostgreSQL
- TypeScript

## Project Structure

The backend application is located in the `api/` directory.

- `api/prisma/schema.prisma` - Defines the Role enum, User, Genre and Book models.
- `api/prisma/seed.ts` - Populates the database with four genres and sixteen books.
- `api/src/prisma/prisma.service.ts` - Manages the Prisma database connection.
- `api/.env.example` - Contains database connection placeholders.
- `api/prisma/migrations/` - Contains database migration history.

## Schema Decisions

### Book and Genre Relationship

The Book model references Genre through the `genreId` foreign key. This creates a one-to-many relationship: one genre can have many books, while each book belongs to one genre.

This design:
- Avoids repeating genre names in book records.
- Maintains data consistency through a foreign key.
- Allows genre information to be updated in one place.
- Makes it easier to retrieve books together with their genres.

### User Roles

The User model includes a Role enum with two values: PATRON and LIBRARIAN. The default role is PATRON, ensuring that new users receive a standard role unless specified otherwise.

## Prisma Service

PrismaService extends PrismaClient and implements OnModuleInit and OnModuleDestroy.

The onModuleInit() method calls $connect() to establish a database connection when the NestJS module initializes. The onModuleDestroy() method disconnects from the database when the application shuts down.

## Database Seeding

The seed script creates four genres:
1. Fiction
2. Science
3. Technology
4. History

It also provides sixteen sample books distributed across the four genres. The script checks for existing books before inserting them to avoid duplicates.

## Environment Configuration

Create a private `.env` file inside the `api/` directory using `.env.example` as a guide.

Configure your PostgreSQL connection details in the private `.env` file. Never commit actual database credentials to GitHub.

## Setup Instructions

Open a terminal in the `api/` directory.

Install dependencies:

```bash
npm install
```

Generate Prisma Client:

```bash
npx prisma generate
```

Check migration status:

```bash
npx prisma migrate status
```

Run database migrations when required:

```bash
npx prisma migrate dev
```

Run the seed script:

```bash
npx prisma db seed
```

Open Prisma Studio:

```bash
npx prisma studio
```

Build the application:

```bash
npm run build
```

Start the development server:

```bash
npm run start:dev
```

## Database Verification

Use Prisma Studio to inspect the database.

Expected seed data:
- At least four genres.
- At least fifteen books.
- Books connected to genres through the genreId foreign key.
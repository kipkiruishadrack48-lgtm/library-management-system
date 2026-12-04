# Library Management System

A full-stack Library Management System built with NestJS, Prisma ORM 7, TypeScript, PostgreSQL, React, and Vite.

The system provides library catalog management, user authentication, borrow request tracking, study-space booking, late-return fine calculation, book reviews, star ratings, and librarian administration.

## Technologies

### Backend
- NestJS 12
- Prisma ORM 7
- PostgreSQL
- TypeScript
- Jest

### Frontend
- React
- Vite
- JavaScript
- CSS

## Project Structure

The project is organized into backend and frontend applications.

### Backend (`api/`)

- `api/prisma/schema.prisma` - Defines database models, relationships, and enums.
- `api/prisma/seed.ts` - Populates the database with sample genres and books.
- `api/prisma/migrations/` - Contains database migration history.
- `api/src/prisma/prisma.service.ts` - Manages the Prisma database connection.
- `api/src/borrow-requests/` - Handles borrow requests, status updates, and fine calculations.
- `api/src/bookings/` - Handles study-space bookings and booking conflict detection.
- `api/src/reviews/` - Handles book reviews and star ratings.
- `api/.env.example` - Provides environment variable placeholders.

### Frontend (`client/`)

Contains the React application, including the library catalog, user features, book reviews, and administrative interfaces.

## Main Features

### 1. Library Catalog

- View available books.
- Access book details.
- Browse books by genre.

### 2. Authentication and User Roles

The system supports two user roles:

- **PATRON** - Standard library user.
- **LIBRARIAN** - Library administrator.

Protected routes use authentication and role-based authorization to restrict access to administrative operations.

### 3. Borrow Tracking

The borrow request system allows patrons to submit requests to borrow books.

Features include:
- Creating borrow requests.
- Viewing personal borrow requests.
- Listing all borrow requests for librarians.
- Updating borrow request statuses.
- Recording return dates.
- Calculating fines for late returns.

Borrow request statuses:

- REQUESTED
- APPROVED
- BORROWED
- RETURNED
- OVERDUE
- CANCELLED

### 4. Late Return Fine Calculation

The system uses a dedicated fine calculator to determine overdue fines.

The calculation considers:
- The book's due date.
- The actual return date.
- The applicable daily fine rate.

On-time or early returns attract no overdue fine. Late returns are charged according to the number of overdue days and the configured daily rate.

The default fine rate is Ksh 10 per overdue day.

### 5. Study-Space Booking

Patrons can book available library spaces.

Features include:
- Creating space bookings.
- Viewing personal bookings.
- Viewing all bookings through librarian administration.
- Checking whether a space exists.
- Validating booking time ranges.
- Preventing overlapping confirmed bookings.

The backend checks existing bookings before creating a new booking and returns a conflict response when the requested time overlaps an existing confirmed booking.

Booking statuses:

- CONFIRMED
- CANCELLED

### 6. Librarian Administration

Librarians have access to protected administrative operations, including:

- Viewing all borrow requests.
- Updating borrow request statuses.
- Viewing all space bookings.

These operations are protected using authentication and librarian role authorization.

### 7. Book Reviews and Star Ratings

Patrons can review books and provide ratings from 1 to 5 stars.

Features include:
- Submitting a book review with a written comment.
- Assigning a rating between 1 and 5.
- Viewing reviews submitted for a book.
- Displaying the average book rating.
- Preventing users from submitting multiple reviews for the same book.

The review system uses authenticated submissions and stores reviews in PostgreSQL through Prisma.

## Database Design

The database uses Prisma ORM and PostgreSQL.

Important models include:

- User
- Book
- Genre
- BorrowRequest
- Space
- Booking
- Review

The schema also defines the Role, BorrowStatus, and BookingStatus enums.

### Book and Genre Relationship

The Book model references Genre through the `genreId` foreign key. This creates a one-to-many relationship: one genre can have many books, while each book belongs to one genre.

This design:
- Avoids repeating genre names in book records.
- Maintains data consistency through a foreign key.
- Allows genre information to be updated in one place.
- Makes it easier to retrieve books together with their genres.

### Borrow Request Relationships

BorrowRequest is connected to User and Book through foreign keys. It also stores request status, due date, return date, and fine amount.

### Space and Booking Relationships

A Space can have multiple bookings, while each Booking belongs to a particular User and Space.

### Review Relationships

A Review is connected to a User and a Book through foreign keys. Each user can submit only one review per book. Reviews store the rating, written comment, and creation date.

## Prisma Service

PrismaService extends PrismaClient and implements OnModuleInit and OnModuleDestroy.

The onModuleInit() method establishes a database connection when the NestJS application starts. The onModuleDestroy() method disconnects from the database when the application shuts down.

## Database Seeding

The seed script creates four genres:

1. Fiction
2. Science
3. Technology
4. History

It also provides sixteen sample books distributed across the four genres. The script checks for existing books before inserting them to avoid duplicates.

## Environment Configuration

Create a private `.env` file inside the `api/` directory using `.env.example` as a guide.

Configure your PostgreSQL connection details in the private `.env` file.

**Important:** Never commit actual database credentials or other secrets to GitHub.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/kipkiruishadrack48-lgtm/library-management-system.git
cd library-management-system
```

### 2. Configure the Backend

Open a terminal in the `api/` directory:

```bash
cd api
npm install
```

Create the private `.env` file and configure the PostgreSQL database connection.

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Run Database Migrations

Check migration status:

```bash
npx prisma migrate status
```

Apply migrations in the development environment when required:

```bash
npx prisma migrate dev
```

### 5. Seed the Database

```bash
npx prisma db seed
```

### 6. Start the Backend

```bash
npm run start:dev
```

### 7. Start the Frontend

Open another terminal at the project root:

```bash
cd client
npm install
npm run dev
```

The Vite development server will display the local frontend address in the terminal.

## Testing and Build Verification

Run backend tests from the `api/` directory:

```bash
npm test -- --runInBand
```

Build the backend:

```bash
npm run build
```

Build the frontend from the `client/` directory:

```bash
npm run build
```

## Database Verification

Use Prisma Studio to inspect the database:

```bash
npx prisma studio
```

Verify that:
- Genres and books are populated.
- Books are connected to genres through the `genreId` foreign key.
- Borrow requests are connected to users and books.
- Spaces and bookings are correctly related.
- Reviews are connected to users and books.
- Borrow statuses and fine amounts are stored correctly.
- Booking records contain the correct date, time, and status.
## Application Screenshots

### Book Catalog

![Library Management System Catalog](docs/screenshots/catalog.png)

## Live Application

- Frontend: https://library-management-system-ruby-ten.vercel.app/
- Backend: https://library-management-system-6tya.onrender.com
## Repository 

GitHub: https://github.com/kipkiruishadrack48-lgtm/library-management-system

## Documentation

See `DEPLOYMENT.md` for deployment preparation, environment variables, and additional deployment instructions.

See `CONTRIBUTIONS.md` for project contribution details.
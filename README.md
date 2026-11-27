
## Schema Decisions

This project uses a relational database structure with Prisma ORM and PostgreSQL.

### Book and Genre Relationship

The Book model references the Genre model through the `genreId` foreign key. This creates a one-to-many relationship because one genre can have many books, while each book belongs to one genre.

This approach was chosen because:

- It avoids repeating genre names in every book record.
- It maintains data consistency through a foreign key.
- It allows genre information to be updated in one place.
- It makes it easier to retrieve books together with their genres.

### User Roles

The User model includes a Role enum with two values: PATRON and LIBRARIAN. The default role is PATRON, ensuring that new users receive a standard role unless specified otherwise.
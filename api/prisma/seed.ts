
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Create four genres
  const fiction = await prisma.genre.upsert({
    where: { name: "Fiction" },
    update: {},
    create: { name: "Fiction" },
  });

  const science = await prisma.genre.upsert({
    where: { name: "Science" },
    update: {},
    create: { name: "Science" },
  });

  const technology = await prisma.genre.upsert({
    where: { name: "Technology" },
    update: {},
    create: { name: "Technology" },
  });

  const history = await prisma.genre.upsert({
    where: { name: "History" },
    update: {},
    create: { name: "History" },
  });

  // Add sixteen books across the four genres
  const books = [
    {
      title: "The Great Adventure",
      author: "John Smith",
      year: 2020,
      genreId: fiction.id,
    },
    {
      title: "A World of Dreams",
      author: "Mary Jones",
      year: 2021,
      genreId: fiction.id,
    },
    {
      title: "The Hidden Secret",
      author: "David Brown",
      year: 2019,
      genreId: fiction.id,
    },
    {
      title: "Journey to Tomorrow",
      author: "Sarah Wilson",
      year: 2022,
      genreId: fiction.id,
    },
    {
      title: "Introduction to Physics",
      author: "Robert Green",
      year: 2023,
      genreId: science.id,
    },
    {
      title: "The Human Body",
      author: "Linda White",
      year: 2020,
      genreId: science.id,
    },
    {
      title: "Discovering Space",
      author: "James Taylor",
      year: 2024,
      genreId: science.id,
    },
    {
      title: "Exploring Chemistry",
      author: "Peter Adams",
      year: 2022,
      genreId: science.id,
    },
    {
      title: "Learning JavaScript",
      author: "Michael Clark",
      year: 2023,
      genreId: technology.id,
    },
    {
      title: "Python for Beginners",
      author: "Emily Davis",
      year: 2022,
      genreId: technology.id,
    },
    {
      title: "Understanding Databases",
      author: "Daniel Lewis",
      year: 2024,
      genreId: technology.id,
    },
    {
      title: "Introduction to Web Development",
      author: "Brian Wilson",
      year: 2023,
      genreId: technology.id,
    },
    {
      title: "The History of Kenya",
      author: "Grace Kamau",
      year: 2021,
      genreId: history.id,
    },
    {
      title: "Ancient Civilizations",
      author: "Peter Mwangi",
      year: 2020,
      genreId: history.id,
    },
    {
      title: "World War Two",
      author: "James Carter",
      year: 2019,
      genreId: history.id,
    },
    {
      title: "African History",
      author: "Mary Njeri",
      year: 2022,
      genreId: history.id,
    },
  ];

  for (const book of books) {
    const existingBook = await prisma.book.findFirst({
      where: {
        title: book.title,
        author: book.author,
      },
    });

    if (!existingBook) {
      await prisma.book.create({ data: book });
    }
  }

  const genreCount = await prisma.genre.count();
  const bookCount = await prisma.book.count();

  console.log(`Genres in database: ${genreCount}`);
  console.log(`Books in database: ${bookCount}`);
  console.log("Seeding completed successfully!");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

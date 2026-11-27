
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  // Get all books
  async findAll() {
    return this.prisma.book.findMany({
      include: {
        genre: true,
      },
    });
  }

  // Get one book by ID
  async findOne(id: number) {
    return this.prisma.book.findUnique({
      where: { id },
      include: {
        genre: true,
      },
    });
  }

  // Create a new book
  async create(data: {
    title: string;
    author: string;
    year: number;
    genreId: number;
  }) {
    return this.prisma.book.create({
      data: {
        title: data.title,
        author: data.author,
        year: data.year,
        genreId: data.genreId,
      },
      include: {
        genre: true,
      },
    });
  }

  // Update an existing book
  async update(
    id: number,
    data: {
      title?: string;
      author?: string;
      year?: number;
      genreId?: number;
    },
  ) {
    return this.prisma.book.update({
      where: { id },
      data,
      include: {
        genre: true,
      },
    });
  }

  // Delete a book
  async remove(id: number) {
    return this.prisma.book.delete({
      where: { id },
    });
  }
}

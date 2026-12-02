import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, bookId: number, rating: number, comment: string) {
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new ConflictException('Rating must be between 1 and 5');
    }

    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const existingReview = await this.prisma.review.findUnique({
      where: {
        userId_bookId: {
          userId,
          bookId,
        },
      },
    });

    if (existingReview) {
      throw new ConflictException('You have already reviewed this book');
    }

    return this.prisma.review.create({
      data: {
        userId,
        bookId,
        rating,
        comment,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findByBook(bookId: number) {
    const book = await this.prisma.book.findUnique({
      where: { id: bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    const reviews = await this.prisma.review.findMany({
      where: { bookId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const averageRating =
      reviews.length === 0
        ? 0
        : reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length;

    return {
      bookId,
      averageRating: Number(averageRating.toFixed(1)),
      totalReviews: reviews.length,
      reviews,
    };
  }
}
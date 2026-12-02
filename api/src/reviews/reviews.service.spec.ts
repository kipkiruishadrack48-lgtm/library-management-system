
import { jest } from '@jest/globals';
import { Test, TestingModule } from '@nestjs/testing';
import {
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ReviewsService', () => {
  let service: ReviewsService;

  const mockPrisma = {
    book: {
      findUnique: jest.fn(),
    },
    review: {
      findUnique: jest.fn(),
      create: jest.fn(),
      findMany: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReviewsService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<ReviewsService>(ReviewsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should reject a rating below 1', async () => {
    await expect(
      service.create(1, 1, 0, 'Not good'),
    ).rejects.toThrow(ConflictException);
  });

  it('should reject a rating above 5', async () => {
    await expect(
      service.create(1, 1, 6, 'Excellent'),
    ).rejects.toThrow(ConflictException);
  });

  it('should reject a review when the book does not exist', async () => {
    mockPrisma.book.findUnique.mockResolvedValue(null);

    await expect(
      service.create(1, 99, 4, 'Good book'),
    ).rejects.toThrow(NotFoundException);
  });

  it('should reject a duplicate review by the same user', async () => {
    mockPrisma.book.findUnique.mockResolvedValue({ id: 1 });
    mockPrisma.review.findUnique.mockResolvedValue({ id: 10 });

    await expect(
      service.create(1, 1, 4, 'Good book'),
    ).rejects.toThrow(ConflictException);
  });

  it('should create a review successfully', async () => {
    const newReview = {
      id: 1,
      userId: 1,
      bookId: 1,
      rating: 5,
      comment: 'Excellent book',
    };

    mockPrisma.book.findUnique.mockResolvedValue({ id: 1 });
    mockPrisma.review.findUnique.mockResolvedValue(null);
    mockPrisma.review.create.mockResolvedValue(newReview);

    await expect(
      service.create(1, 1, 5, 'Excellent book'),
    ).resolves.toEqual(newReview);

    expect(mockPrisma.review.create).toHaveBeenCalled();
  });

  it('should calculate the average rating for a book', async () => {
    mockPrisma.book.findUnique.mockResolvedValue({ id: 1 });
    mockPrisma.review.findMany.mockResolvedValue([
      { id: 1, rating: 5 },
      { id: 2, rating: 4 },
      { id: 3, rating: 3 },
    ]);

    const result = await service.findByBook(1);

    expect(result.averageRating).toBe(4);
    expect(result.totalReviews).toBe(3);
  });

  it('should return zero average when a book has no reviews', async () => {
    mockPrisma.book.findUnique.mockResolvedValue({ id: 1 });
    mockPrisma.review.findMany.mockResolvedValue([]);

    const result = await service.findByBook(1);

    expect(result.averageRating).toBe(0);
    expect(result.totalReviews).toBe(0);
  });
});

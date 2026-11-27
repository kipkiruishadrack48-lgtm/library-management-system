
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  ParseIntPipe,
  Body,
} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // Get all books
  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  // Get one book by ID
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  // Create a new book
  @Post()
  create(
    @Body()
    data: {
      title: string;
      author: string;
      year: number;
      genreId: number;
    },
  ) {
    return this.booksService.create(data);
  }

  // Update an existing book
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    data: {
      title?: string;
      author?: string;
      year?: number;
      genreId?: number;
    },
  ) {
    return this.booksService.update(id, data);
  }

  // Delete a book
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.remove(id);
  }
}

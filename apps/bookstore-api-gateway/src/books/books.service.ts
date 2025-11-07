import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { BOOKS_PATTERNS } from '@app/contracts/books/books.patterns';
import { BookDto, CreateBookDto, UpdateBookDto } from '@app/contracts/books';
import { BOOKS_CLIENT } from './constants';

@Injectable()
export class BooksService {
  constructor(@Inject(BOOKS_CLIENT) private booksClient: ClientProxy) {}

  create(createBookDto: CreateBookDto) {
    return this.booksClient.send<BookDto, CreateBookDto>(
      BOOKS_PATTERNS.CREATE,
      createBookDto,
    );
  }

  findAll() {
    return this.booksClient.send<BookDto[]>(BOOKS_PATTERNS.FIND_ALL, {});
  }

  findOne(id: number) {
    return this.booksClient.send<BookDto>(BOOKS_PATTERNS.FIND_ONE, id);
  }

  update(updateBookDto: UpdateBookDto) {
    return this.booksClient.send<BookDto, UpdateBookDto>(
      BOOKS_PATTERNS.UPDATE,
      updateBookDto,
    );
  }

  remove(id: number) {
    return this.booksClient.send<BookDto, number>(BOOKS_PATTERNS.REMOVE, id);
  }
}

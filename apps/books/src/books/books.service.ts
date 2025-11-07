import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookDto } from './dto/book.dto';

@Injectable()
export class BooksService {
  private books: BookDto[] = [
    { id: 1, title: 'Title 1', author: 'Author 1', rating: 3.9 },
    { id: 2, title: 'Title 2', author: 'Author 2', rating: 4.7 },
  ];

  create(createBookDto: CreateBookDto) {
    const newBook = { id: this.books.length + 1, ...createBookDto };
    this.books.push(newBook);

    return newBook;
  }

  findAll() {
    return this.books;
  }

  findOne(id: number) {
    const book = this.books.find((value) => value.id == id);

    if (!book) throw new NotFoundException('Book not found');

    return book;
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    let book = this.books.find((value) => value.id == id);

    if (!book) throw new NotFoundException('Book not found');

    book = { ...book, ...updateBookDto };

    return book;
  }

  remove(id: number) {
    for (let i = 0; i < this.books.length; i++) {
      const book = this.books[i];

      if (book.id == id) {
        this.books.splice(i, 1);

        return book;
      }
    }

    throw new NotFoundException('Book not found');
  }
}

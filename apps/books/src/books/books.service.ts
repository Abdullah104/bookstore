import { Injectable, NotFoundException } from '@nestjs/common';
import { BookDto } from '@app/contracts/books/book.dto';
import { CreateBookDto, UpdateBookDto } from '@app/contracts/books';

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
    const index = this.books.findIndex((value) => value.id == id);
    let book = this.books.at(index);

    if (!book) throw new NotFoundException('Book not found');

    book = { ...book, ...updateBookDto };

    this.books[index] = book;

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

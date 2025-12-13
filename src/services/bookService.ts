import { books } from '../constants/constants';
import { type IBook, type IBookWID } from '../types/book';
import genId from '../utils/genId';

class BookService {
  static getAllBooks(): IBook[] {
    return books;
  }

  static addBook(book: IBookWID): void {
    books.push({ ...book, id: genId() });

  }

  static renderBooks(bookList: HTMLUListElement): void {
    bookList.innerHTML = '';
    books.forEach((book) => {
      const li = document.createElement('li');
      li.textContent = `${book.title} by ${book.author} (${book.year}) - ${book.type}`;
      bookList.append(li);
    });
  }
}

export default BookService;
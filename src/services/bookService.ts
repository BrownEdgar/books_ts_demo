import { books } from '../constants/constants';
import { type IBook, type IBookWID } from '../types/book';
import genId from '../utils/genId';
import Storage from './storage';

class BookService {
  static getAllBooks(): IBook[] {
    return books;
  }

  static addBook(book: IBookWID): void {
    const localBooks = Storage.getData<IBook[]>('books')!;
    localBooks.push({ ...book, id: genId() });
    Storage.saveData('books', localBooks);
  }

  static renderBooks(bookList: HTMLUListElement): void {
    bookList.innerHTML = '';
    const books = Storage.getData<IBook[]>('books');
    if (books) {
      books.forEach((book) => {
        const li = document.createElement('li');
        li.textContent = `${book.title} by ${book.author} (${book.year}) - ${book.type}`;
        bookList.append(li);
      });
    }
  }
}

export default BookService;
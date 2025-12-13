import { books, PER_PAGE } from '../constants/constants';
import { type IBook, type IBookWID, BookType } from '../types/book';
import genId from '../utils/genId';
import Storage from './storage';

class BookService {
  static getAllBooks(): IBook[] {
    return books;
  }

  static addBook(book: IBookWID): void {
    const localBooks = Storage.getData<IBook[]>('books');
    if (!localBooks) {
      Storage.saveData('books', [{ ...book, id: genId() }]);
      return;
    }
    localBooks.push({ ...book, id: genId() });
    Storage.saveData('books', localBooks);
  }

  static renderBooks(bookList: HTMLUListElement, page: number = 1): void {
    bookList.innerHTML = '';

    const x = page * PER_PAGE;
    const y = x - PER_PAGE;
    const books = Storage.getData<IBook[]>('books');
    if (books) {
      books
        .slice(y, x)
        .forEach((book) => {
          const li = document.createElement('li');
          li.textContent = `${book.title} by ${book.author} (${book.year}) - ${book.type}`;
          bookList.append(li);
        });
    }
  }

  static renderFilteredBooks(bookList: HTMLUListElement, books: IBook[]): void {
    bookList.innerHTML = '';
    books.forEach((book) => {
      const li = document.createElement('li');
      li.textContent = `${book.title} by ${book.author} (${book.year}) - ${book.type}`;
      bookList.append(li);
    });
  }

  static filterBooks(bookName: string, bookType: string): IBook[] {
    const localBooks = Storage.getData<IBook[]>('books');
    if (!localBooks) return [];

    const typeMap: Record<string, BookType> = {
      'fantasy': BookType.FANTASY,
      'history': BookType.HISTORY,
      'science': BookType.SCIENCE,
      'technology': BookType.TECHNOLOGY,
    };

    if (bookType === 'all') {
      return localBooks.filter((book) => book.title.toLowerCase().includes(bookName.toLowerCase()));
    } else {
      const enumType = typeMap[bookType.toLowerCase()];
      if (!enumType) return [];
      return localBooks.filter(
        (book) => book.title.toLowerCase().includes(bookName.toLowerCase()) && book.type === enumType
      );
    }
  }
}

export default BookService;
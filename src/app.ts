import BookService from './services/bookService';
import Storage from './services/storage';
import type { IBook, IBookWID } from './types/book';

const addBookForm = document.getElementById('addBookForm') as HTMLFormElement;
const bookList = document.getElementById('booksList') as HTMLUListElement;

// Initial render of books
BookService.renderBooks(bookList);
const books = Storage.getData<IBook[]>('books');
if (books === null) {
  Storage.saveData('books', BookService.getAllBooks());
}

// Handle form submission to add a new book
addBookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(addBookForm);
  const newBook = Object.fromEntries(formData.entries());
  BookService.addBook(newBook as unknown as IBookWID);
  BookService.renderBooks(bookList);
});


import { PER_PAGE } from './constants/constants';
import BookService from './services/bookService';
import Storage from './services/storage';
import type { IBook, IBookWID } from './types/book';
import { BookType } from './types/book';

const addBookForm = document.getElementById('addBookForm') as HTMLFormElement | null;
const bookList = document.getElementById('booksList') as HTMLUListElement | null;
const filterForm = document.getElementById('filterForm') as HTMLFormElement | null;
const paginationList = document.getElementById('paginationList') as HTMLUListElement | null;

// Initialize books in storage
let books = Storage.getData<IBook[]>('books');
if (!books) {
  books = BookService.getAllBooks();
  Storage.saveData('books', books);
}

// Initial render of books
if (bookList) {
  BookService.renderBooks(bookList);
}

// Handle form submission to add a new book
addBookForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(addBookForm as HTMLFormElement);
  const formEntries = Object.fromEntries(formData.entries());

  // Преобразуем значения формы в правильные типы
  const typeMap: Record<string, BookType> = {
    'fantasy': BookType.FANTASY,
    'history': BookType.HISTORY,
    'science': BookType.SCIENCE,
    'technology': BookType.TECHNOLOGY,
  };

  const newBook: IBookWID = {
    title: formEntries.title as string,
    author: formEntries.author as string,
    year: Number(formEntries.year),
    type: typeMap[formEntries.type as string] || BookType.FANTASY,
  };

  BookService.addBook(newBook);
  if (bookList) {
    BookService.renderBooks(bookList);
  }

  // Обновляем пагинацию
  const updatedBooks = Storage.getData<IBook[]>('books');
  if (updatedBooks) {
    updatePagination(updatedBooks.length);
  }
});

// filter form
filterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const searchInput = filterForm.querySelector('#search') as HTMLInputElement;
  const filterTypeSelect = filterForm.querySelector('#filterType') as HTMLSelectElement;

  if (!searchInput || !filterTypeSelect) return;

  const bookName = searchInput.value;
  const bookType = filterTypeSelect.value;
  const filteredBooks = BookService.filterBooks(bookName, bookType);
  if (bookList) {
    BookService.renderFilteredBooks(bookList, filteredBooks);
  }
});

// Функция для обновления пагинации
function updatePagination(totalBooks: number): void {
  if (!paginationList) return;
  paginationList.innerHTML = '';

  const totalPages = Math.ceil(totalBooks / PER_PAGE);
  for (let i = 1; i <= totalPages; i++) {
    const li = document.createElement('li');
    li.setAttribute('data-page', i.toString());
    li.textContent = i.toString();
    li.addEventListener('click', (e) => {
      const page = (e.currentTarget as HTMLLIElement).dataset.page;
      if (page && bookList) {
        BookService.renderBooks(bookList, parseInt(page));
      }
    });
    paginationList.append(li);
  }
}

// Initial pagination
if (books) {
  updatePagination(books.length);
}

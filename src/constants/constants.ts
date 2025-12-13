import { BookType, type IBook } from '../types/book';

export const books: Array<IBook> = [
  { id: 1, title: "1984", author: "George Orwell", year: 1949, type: BookType.FANTASY },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, type: BookType.HISTORY },
  { id: 3, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, type: BookType.SCIENCE },
];
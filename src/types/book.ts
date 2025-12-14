export enum BookType {
  FANTASY = "FANTASY",
  HISTORY = "HISTORY",
  SCIENCE = "SCIENCE",
  TECHNOLOGY = "TECHNOLOGY",
}




export interface IBookWID {
  title: string;
  author: string;
  year: number | string;
  type: BookType;
}

export interface IBook extends IBookWID {
  id: number | string;
}
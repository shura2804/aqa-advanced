import Book from "./Book.js";
import EBook from "./EBook.js";

const book1 = new Book(
    "Harry Potter and the Philosopher's Stone",
    "J. K. Rowling",
    1997
);

const book2 = new Book(
    "The Hobbit",
    "J. R. R. Tolkien",
    1937
);

const ebook = new EBook(
    "Clean Code",
    "Robert C. Martin",
    2008,
    "PDF"
);

book1.printInfo();

console.log("----------------");

book2.printInfo();

console.log("----------------");

ebook.printInfo();

console.log("----------------");


book1.title = "Harry Potter and the Chamber of Secrets";
ebook.fileFormat = "EPUB";

const books = [book1, book2, ebook];

const oldestBook = Book.findOldestBook(books);

console.log("----------------");
console.log("Oldest book:");
oldestBook.printInfo();


console.log(book1.title);
console.log(ebook.fileFormat);

console.log("----------------");

const ebookFromBook = EBook.createFromBook(book1, "EPUB");

ebookFromBook.printInfo();
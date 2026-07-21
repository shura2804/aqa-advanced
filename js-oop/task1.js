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

// Используем сеттеры для изменения значений
book1.title = "Harry Potter and the Chamber of Secrets";
ebook.fileFormat = "EPUB";

// Используем геттеры для получения значений
console.log(book1.title);
console.log(ebook.fileFormat);
class Book {

    constructor(title, author, copies) {

        this.title = title;
        this.author = author;
        this.copies = copies;

    }

    summary() {

        return `${this.title} by ${this.author} (${this.copies} copies)`;

    }

}

class Library {

    constructor(name) {

        this.name = name;
        this.books = [];
        this.issued = [];

    }

    addBook(book) {

        this.books.push(book);

    }

    findByTitle(title) {

        for (let i = 0; i < this.books.length; i++) {

            if (this.books[i].title === title) {

                return this.books[i];

            }

        }

        return undefined;

    }

    issueBook(title, memberName) {

        let book = this.findByTitle(title);

        if (book === undefined) {

            return "Book not found";

        }

        if (book.copies === 0) {

            return "No copies left";

        }

        book.copies--;

        this.issued.push({

            title: title,
            memberName: memberName

        });

        return `Issued to ${memberName}`;

    }

}

let book1 = new Book("Ocean of Dreams", "Arjun Mehta", 2);

let book2 = new Book("Silent Mountains", "Neha Sharma", 3);

let book3 = new Book("Golden Horizon", "Ravi Kapoor", 4);

let book4 = new Book("The Lost Compass", "Priya Desai", 1);

let book5 = new Book("Mystic Forest", "Amit Patel", 3);

let library = new Library("City Library");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);

for (let i = 0; i < library.books.length; i++) {

    console.log(library.books[i].summary());

}

console.log(library.findByTitle("Ocean of Dreams"));

console.log(library.findByTitle("Unknown Book"));

let bookTitle = document.getElementById("bookTitle");

let memberInput = document.getElementById("memberName");

let issueBtn = document.getElementById("issueBtn");

let message = document.getElementById("message");

let bookList = document.getElementById("bookList");

function loadBooks() {

    bookTitle.innerHTML = "";

    for (let i = 0; i < library.books.length; i++) {

        let option = document.createElement("option");

        option.value = library.books[i].title;

        option.textContent = library.books[i].title;

        bookTitle.appendChild(option);

    }

}

function showBooks() {

    bookList.innerHTML = "";

    for (let i = 0; i < library.books.length; i++) {

        let book = library.books[i];

        let tr = document.createElement("tr");

        let title = document.createElement("td");

        let author = document.createElement("td");

        let copies = document.createElement("td");

        title.textContent = book.title;

        author.textContent = book.author;

        copies.textContent = book.copies;

        tr.appendChild(title);

        tr.appendChild(author);

        tr.appendChild(copies);

        bookList.appendChild(tr);

    }

}

issueBtn.onclick = function() {

    let title = bookTitle.value;

    let memberName = memberInput.value.trim();

    if (memberName === "") {

        message.textContent = "Enter member name first";

        message.style.color = "red";

        return;

    }

    let result = library.issueBook(title, memberName);

    message.textContent = result;

    if (result === "No copies left" || result === "Book not found") {

        message.style.color = "red";

    } else {

        message.style.color = "green";

    }

    showBooks();

    memberInput.value = "";

    memberInput.focus();

};

loadBooks();

showBooks();
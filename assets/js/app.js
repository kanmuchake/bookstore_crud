
const bookForm=document.getElementById('bookForm');

const bookTitlecontrol=document.getElementById('bookTitle');

const authorNamecontrol=document.getElementById('authorName');

const bookPricecontrol=document.getElementById('bookPrice');

const bookCategorycontrol=document.getElementById('bookCategory');

const bookStockcontrol=document.getElementById('bookStock');

const publishedDatecontrol=document.getElementById('publishedDate');

const submitBtn=document.getElementById('submitBtn');

const  updateBtn=document.getElementById('updateBtn');

const bookContainer=document.getElementById('bookContainer')


let bookArr = [
    {
        bookId: 1,
        bookTitle: "The Silent Patient",
        authorName: "Alex Michaelides",
        bookPrice: 399,
        bookCategory: "Mystery",
        bookStock: 10,
        publishedDate: "2019-02-05"

    },

    {
        bookId: 2,
        bookTitle: "The Alchemist",
        authorName: "Paulo Coelho",
        bookPrice: 299,
        bookCategory: "Fiction",
        bookStock: 15,
        publishedDate: "1988-01-01"
    },

    {
        bookId: 3,
        bookTitle: "It Ends With Us",
        authorName: "Colleen Hoover",
        bookPrice: 450,
        bookCategory: "Romance",
        bookStock: 8,
        publishedDate: "2016-08-02"
    },

    {
        bookId: 4,
        bookTitle: "Atomic Habits",
        authorName: "James Clear",
        bookPrice: 499,
        bookCategory: "Self Help",
        bookStock: 20,
        publishedDate: "2018-10-16"
    },

    {
        bookId: 5,
        bookTitle: "Harry Potter",
        authorName: "J.K. Rowling",
        bookPrice: 550,
        bookCategory: "Fantasy",
        bookStock: 12,
        publishedDate: "1997-06-26"
    }

 ];


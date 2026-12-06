
const bookForm = document.getElementById('bookForm');
const titleControl = document.getElementById('bookTitle');
const authorControl = document.getElementById('authorName');
const priceControl = document.getElementById('bookPrice');
const categoryControl = document.getElementById('bookCategory');
const stockControl = document.getElementById('bookStock');
const dateControl = document.getElementById('publishedDate');
const bookContainer = document.getElementById('bookContainer');

const Addbtn = document.getElementById('submitBtn');
const updatebtn = document.getElementById('updateBtn');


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


function createtable(arr) {
    let result = '';
    arr.forEach((ele, a) => {

        result += `
        <tr id="${ele.bookId}">

            <td>${a + 1}</td>
            <td>${ele.bookTitle}</td>
            <td>${ele.authorName}</td>
            <td>₹ ${ele.bookPrice}</td>
            <td>${ele.bookCategory}</td>
            <td>${ele.bookStock}</td>
            <td>${ele.publishedDate}</td>

            <td>
                <button 
                    class="btn btn-sm btn-outline-info"
                    data-id="${ele.bookId}"
                    onclick="onEdit(this)">
                    <i class="fa-solid fa-pen"></i>
                    Edit
                </button>
            </td>

            <td>
                <button
                    class="btn btn-sm btn-outline-danger"
                    data-id="${ele.bookId}"
                    onclick="onRemove(this)">
                    <i class="fa-solid fa-trash"></i>
                    Delete
                </button>
            </td>
        </tr>
        `;
    });

    bookContainer.innerHTML = result;

}

createtable(bookArr);

function onBookAdd(e) {
    e.preventDefault();
    let bookObj = {
        bookId: crypto.randomUUID(),
        bookTitle: titleControl.value,
        authorName: authorControl.value,
        bookPrice: Number(priceControl.value),
        bookCategory: categoryControl.value,
        bookStock: Number(stockControl.value),
        publishedDate: dateControl.value
    };


    console.log(bookObj);

    bookArr.push(bookObj);

    bookForm.reset();

    createtable(bookArr);

    Swal.fire({

        title: "Book Added Successfully!",

        icon: "success",

        timer: 2000

    });

}

function onEdit(ele) {
    let EDIT_ID = ele.getAttribute('data-id');
    console.log(EDIT_ID)

    let EDIT_OBJ = bookArr.find(e => {

        return e.bookId == EDIT_ID;
    });

    console.log(EDIT_OBJ);
    titleControl.value = EDIT_OBJ.bookTitle;
    authorControl.value = EDIT_OBJ.authorName;
    priceControl.value = EDIT_OBJ.bookPrice;
    categoryControl.value = EDIT_OBJ.bookCategory;
    stockControl.value = EDIT_OBJ.bookStock;
    dateControl.value = EDIT_OBJ.publishedDate;

    Addbtn.classList.add('d-none');

    updatebtn.classList.remove('d-none');
    bookForm.setAttribute('edit-id', EDIT_ID);

}


function onBookUpdate() {

    let update_Id = bookForm.getAttribute('edit-id');

    let update_Obj = {

        bookId: update_Id,

        bookTitle: titleControl.value,

        authorName: authorControl.value,
        bookPrice: Number(priceControl.value),
        bookCategory: categoryControl.value,
        bookStock: Number(stockControl.value),
        publishedDate: dateControl.value

    };
    console.log(update_Obj);
    let getIndex = bookArr.findIndex(e => {

        return e.bookId == update_Id;
    });
    if (getIndex === -1) {
        return;
    }
    bookArr[getIndex] = update_Obj;


    bookForm.reset();
    Addbtn.classList.remove('d-none');

    updatebtn.classList.add('d-none');
    bookForm.removeAttribute('edit-id');
    createtable(bookArr);
    Swal.fire({

        title: "Book Updated Successfully!",

        icon: "success",

        timer: 2000

    });

}
function onRemove(r) {
    let getconfirm = confirm('Are you sure you want to delete this book?');
    if (getconfirm) { 

        let REMOVE_ID = r.getAttribute('data-id');
        let removeIndex = bookArr.findIndex(e => {

            return e.bookId == REMOVE_ID;

        });


        if (removeIndex !== -1) {

            bookArr.splice(removeIndex, 1);
        }

        console.log(bookArr);

        createtable(bookArr);
        Swal.fire({

            title: "Book Deleted Successfully!",

            icon: "success",

            timer: 2000

        });
    }
}

bookForm.addEventListener('submit', onBookAdd);

updatebtn.addEventListener('click', onBookUpdate);


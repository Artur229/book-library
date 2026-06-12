const myLibrary = []

const addBtn = document.getElementById('add-btn')
const form = document.getElementById('book-form')

function Book(title, author, pages, read) {
    this.title = title
    this.author = author
    this.pages = pages
    this.read = read
}

function addBookToLibrary() {
    const title = document.getElementById('book-title').value
    const author = document.getElementById('book-author').value
    const pages = document.getElementById('pages').value
    const read = document.getElementById('status').checked 

    const newBook = new Book(title, author, pages, read)

    myLibrary.push(newBook)
    displayBooks()
} 

addBtn.addEventListener('click', () => {
    form.classList.toggle('off')
}

)

form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    addBookToLibrary(); 
    displayBooks();     
    
    form.reset();       
    form.classList.add('off'); 
});

function displayBooks() {
    const grid = document.getElementById('book-grid')
    grid.innerHTML = '' 

    myLibrary.forEach((book, index) => {
        const bookCard = document.createElement('div')
        bookCard.classList.add('book-card')
        bookCard.innerHTML = ` 
        <h3>${book.title}</h3>
            <p>By ${book.author}</p>
            <div class="actions">
                <button class="status-btn ${book.read? "read" : "not-read"}" onclick="changeStatus('${book.id}')">${book.read? "Read" : "Not Yet"}</button>
                <button class="remove" onclick="removeBook('${book.id}')">Remove</button>
            </div>

        `;
        grid.appendChild(bookCard)
    })
}

function removeBook(index) {
    myLibrary.splice(index, 1); 
    displayBooks(); 
}

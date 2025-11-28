document.addEventListener('DOMContentLoaded', function() {
    // Load books on page load
    loadBooks();

    // Cart functionality (simple session-based for demo)
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    updateCartCount();

    // View cart button (basic alert for demo; expand to a modal/page)
    document.getElementById('view-cart').addEventListener('click', function() {
        alert('Cart Items: ' + JSON.stringify(cart));
    });
});

// Function to load books via AJAX
function loadBooks() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'php/fetch_books.php', true);
    xhr.onload = function() {
        if (this.status === 200) {
            const books = JSON.parse(this.responseText);
            displayBooks(books);
        }
    };
    xhr.send();
}

// Function to display books
function displayBooks(books) {
    const catalog = document.getElementById('book-catalog');
    catalog.innerHTML = '';  // Clear existing content

    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <img src="images/${book.cover_image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Category: ${book.category}</p>
            <p>Price: $${book.price}</p>
            <button class="add-to-cart" data-id="${book.id}">Add to Cart</button>
        `;
        catalog.appendChild(bookCard);
    });

    // Add event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const bookId = this.getAttribute('data-id');
            addToCart(bookId);
        });
    });
}

// Function to add to cart
function addToCart(bookId) {
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    cart.push(bookId);  // Simple: just store ID; in real app, store full details
    sessionStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert('Book added to cart!');
}

// Function to update cart count
function updateCartCount() {
    const cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = cart.length;
}
// your JS code here. If required.
const products = [
    { id: 1, name: "Product 1", price: 10.00 },
    { id: 2, name: "Product 2", price: 20.00 },
    { id: 3, name: "Product 3", price: 30.00 },
    { id: 4, name: "Product 4", price: 40.00 }, // Naya product add kiya
    { id: 5, name: "Product 5", price: 50.00 }  // Naya product add kiya
];

// DOM elements
const productList = document.getElementById('product-list');
const cartList = document.getElementById('cart-list');
const clearCartBtn = document.getElementById('clear-cart-btn');
const cartCountDisplay = document.getElementById('cart-count');

// Initialize cart from sessionStorage
let cart = JSON.parse(sessionStorage.getItem('cart')) || [];

// Function to render products
function renderProducts() {
    productList.innerHTML = ''; // Clear existing content
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <span>${product.name} - $${product.price.toFixed(2)}</span>
            <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `;
        productList.appendChild(productDiv);
    });
}

// Function to render cart items
function renderCart() {
    cartList.innerHTML = ''; // Clear existing content
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartList.appendChild(li);
    });
    // Update the cart count display
    cartCountDisplay.textContent = cart.length;
}

// Function to add a product to the cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        // Save to sessionStorage
        sessionStorage.setItem('cart', JSON.stringify(cart));
        // Update UI
        renderCart();
    }
}

// Function to clear the cart
function clearCart() {
    cart = [];
    sessionStorage.removeItem('cart');
    renderCart();
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderCart(); // Render any existing items from sessionStorage on load
});

// Event delegation for "Add to Cart" buttons
productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart-btn')) {
        const productId = parseInt(e.target.getAttribute('data-id'), 10);
        addToCart(productId);
    }
});

// Event listener for "Clear Cart" button
clearCartBtn.addEventListener('click', clearCart);
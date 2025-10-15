const products = [
    { id: 1, name: "Classic T-Shirt", category: "men", price: 29.99, rating: 4.5, emoji: "👕", badge: "New" },
    { id: 2, name: "Denim Jeans", category: "men", price: 79.99, rating: 4.8, emoji: "👖", badge: "" },
    { id: 3, name: "Summer Dress", category: "women", price: 89.99, rating: 4.7, emoji: "👗", badge: "Sale" },
    { id: 4, name: "Leather Jacket", category: "men", price: 199.99, rating: 4.9, emoji: "🧥", badge: "" },
    { id: 5, name: "Sneakers", category: "accessories", price: 119.99, rating: 4.6, emoji: "👟", badge: "Popular" },
    { id: 6, name: "Elegant Blouse", category: "women", price: 59.99, rating: 4.4, emoji: "👚", badge: "" },
    { id: 7, name: "Wool Sweater", category: "men", price: 69.99, rating: 4.5, emoji: "🧶", badge: "New" },
    { id: 8, name: "Sport Shorts", category: "men", price: 39.99, rating: 4.3, emoji: "🩳", badge: "" },
    { id: 9, name: "Handbag", category: "accessories", price: 149.99, rating: 4.8, emoji: "👜", badge: "Sale" },
    { id: 10, name: "Winter Coat", category: "women", price: 229.99, rating: 4.9, emoji: "🧥", badge: "" },
    { id: 11, name: "Baseball Cap", category: "accessories", price: 24.99, rating: 4.2, emoji: "🧢", badge: "" },
    { id: 12, name: "Sunglasses", category: "accessories", price: 89.99, rating: 4.6, emoji: "🕶️", badge: "Popular" }
];

let cart = [];
let currentFilter = 'all';
let currentProducts = [...products];

function renderProducts(productsToRender) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                ${product.emoji}
                ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}</div>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterProducts(category) {
    currentFilter = category;
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(p => p.category === category);
    }
    renderProducts(currentProducts);
}

function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    let sorted = [...currentProducts];

    if (sortValue === 'price-low') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts(sorted);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();

    // Cart animation
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => cartIcon.style.transform = 'scale(1)', 300);
}

function updateCart() {
    document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = '';

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-info">
                <div><strong>${item.name}</strong></div>
                <div>$${item.price} x ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert('Thank you for your purchase! Total: $' + cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2));
    cart = [];
    updateCart();
    toggleCart();
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = currentProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
});

// Initialize
renderProducts(products);

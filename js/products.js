// Extended product data for the products page
const allProducts = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "electronics",
        price: 199.99,
        originalPrice: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        reviews: 128,
        badge: "Best Seller",
        description: "High-quality wireless headphones with noise cancellation and premium sound quality.",
        features: ["sale", "bestseller"]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 349.99,
        originalPrice: 449.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.8,
        reviews: 89,
        badge: "New",
        description: "Advanced smartwatch with health monitoring, GPS, and smartphone integration.",
        features: ["new"]
    },
    {
        id: 3,
        name: "Designer Leather Jacket",
        category: "fashion",
        price: 289.99,
        originalPrice: 389.99,
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        reviews: 56,
        badge: "Limited Edition",
        description: "Genuine leather jacket with modern design and premium craftsmanship.",
        features: ["sale"]
    },
    {
        id: 4,
        name: "Minimalist Backpack",
        category: "fashion",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.3,
        reviews: 203,
        description: "Sleek and functional backpack perfect for work or travel.",
        features: ["sale"]
    },
    {
        id: 5,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 49.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        reviews: 167,
        badge: "Sale",
        description: "Extra thick yoga mat with superior grip and comfort.",
        features: ["sale"]
    },
    {
        id: 6,
        name: "Ceramic Vase Set",
        category: "home",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.4,
        reviews: 92,
        description: "Elegant ceramic vase set to enhance your home decor.",
        features: ["sale"]
    },
    {
        id: 7,
        name: "4K Webcam",
        category: "electronics",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.2,
        reviews: 145,
        badge: "Popular",
        description: "Professional 4K webcam with auto-focus and noise reduction.",
        features: ["sale"]
    },
    {
        id: 8,
        name: "Running Shoes Pro",
        category: "sports",
        price: 159.99,
        originalPrice: 199.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.7,
        reviews: 234,
        badge: "Best Seller",
        description: "Professional running shoes with advanced cushioning technology.",
        features: ["bestseller"]
    },
    {
        id: 9,
        name: "Silk Scarf Collection",
        category: "fashion",
        price: 69.99,
        originalPrice: 89.99,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.5,
        reviews: 78,
        description: "Luxurious silk scarves with elegant patterns and designs.",
        features: ["new"]
    },
    {
        id: 10,
        name: "Smart Home Hub",
        category: "electronics",
        price: 99.99,
        originalPrice: 149.99,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.1,
        reviews: 167,
        badge: "New",
        description: "Control all your smart devices from one central hub.",
        features: ["new"]
    },
    {
        id: 11,
        name: "Dumbbell Set",
        category: "sports",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.6,
        reviews: 189,
        description: "Adjustable dumbbell set for home workouts.",
        features: ["sale"]
    },
    {
        id: 12,
        name: "Throw Pillows Set",
        category: "home",
        price: 39.99,
        originalPrice: 59.99,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        rating: 4.3,
        reviews: 98,
        description: "Soft and stylish throw pillows to brighten any room.",
        features: ["sale"]
    }
];

// State management
let currentPage = 1;
let productsPerPage = 12;
let filteredProducts = [...allProducts];
let currentView = 'grid';
let currentSort = 'featured';

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const resultsCount = document.getElementById('results-count');
const mobileFiltersBtn = document.getElementById('mobile-filters-btn');
const filtersSidebar = document.getElementById('filters-sidebar');
const closeFilters = document.getElementById('close-filters');
const gridViewBtn = document.getElementById('grid-view');
const listViewBtn = document.getElementById('list-view');
const sortDropdown = document.getElementById('sort-dropdown');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    initializeEventListeners();
    checkUrlParams();
});

// Load products
function loadProducts() {
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    updateResultsCount();
    updatePagination();
}

// Create product card (reusing from main.js)
function createProductCard(product) {
    const stars = generateStars(product.rating);
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <button class="product-wishlist" onclick="toggleWishlist(${product.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-current">$${product.price}</span>
                    <span class="price-original">$${product.originalPrice}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="quick-view" onclick="quickView(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Generate stars (reusing from main.js)
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Apply filters
function applyFilters() {
    const selectedCategories = Array.from(document.querySelectorAll('#category-filters input:checked'))
        .map(input => input.value);
    const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
    const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;
    const selectedRatings = Array.from(document.querySelectorAll('input[id^="rating-"]:checked'))
        .map(input => parseFloat(input.value));
    const selectedFeatures = Array.from(document.querySelectorAll('input[id^="feat-"]:checked'))
        .map(input => input.value);

    filteredProducts = allProducts.filter(product => {
        // Category filter
        if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
            return false;
        }

        // Price filter
        if (product.price < minPrice || product.price > maxPrice) {
            return false;
        }

        // Rating filter
        if (selectedRatings.length > 0) {
            const minRating = Math.max(...selectedRatings);
            if (product.rating < minRating) {
                return false;
            }
        }

        // Features filter
        if (selectedFeatures.length > 0) {
            const hasFeature = selectedFeatures.some(feature => 
                product.features && product.features.includes(feature)
            );
            if (!hasFeature) {
                return false;
            }
        }

        return true;
    });

    currentPage = 1;
    sortProducts();
}

// Sort products
function sortProducts() {
    const sortValue = document.getElementById('sort-dropdown').value;
    currentSort = sortValue;

    switch (sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filteredProducts.sort((a, b) => {
                const aNew = a.features && a.features.includes('new') ? 1 : 0;
                const bNew = b.features && b.features.includes('new') ? 1 : 0;
                return bNew - aNew;
            });
            break;
        case 'featured':
        default:
            filteredProducts.sort((a, b) => {
                const aBestseller = a.features && a.features.includes('bestseller') ? 1 : 0;
                const bBestseller = b.features && b.features.includes('bestseller') ? 1 : 0;
                return bBestseller - aBestseller;
            });
            break;
    }

    loadProducts();
}

// Clear category filters
function clearCategoryFilters() {
    document.querySelectorAll('#category-filters input').forEach(input => {
        input.checked = false;
    });
    applyFilters();
}

// Update price from slider
function updatePriceFromSlider() {
    const slider = document.getElementById('price-slider');
    const maxPriceInput = document.getElementById('max-price');
    maxPriceInput.value = slider.value;
    applyFilters();
}

// Set view (grid/list)
function setView(view) {
    currentView = view;
    const productsGrid = document.getElementById('products-grid');
    
    if (view === 'list') {
        productsGrid.classList.add('list-view');
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
    } else {
        productsGrid.classList.remove('list-view');
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
    }
}

// Update results count
function updateResultsCount() {
    const start = (currentPage - 1) * productsPerPage + 1;
    const end = Math.min(currentPage * productsPerPage, filteredProducts.length);
    resultsCount.textContent = filteredProducts.length;
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const pagination = document.getElementById('pagination');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Update prev/next buttons
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;

    // Generate page numbers
    let pageNumbers = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        pageNumbers += `
            <button class="${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>
        `;
    }

    pagination.innerHTML = `
        <button onclick="changePage('prev')" id="prev-btn" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
        ${pageNumbers}
        <button onclick="changePage('next')" id="next-btn" ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
}

// Change page
function changePage(direction) {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    
    if (direction === 'prev' && currentPage > 1) {
        currentPage--;
    } else if (direction === 'next' && currentPage < totalPages) {
        currentPage++;
    }
    
    loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go to specific page
function goToPage(page) {
    currentPage = page;
    loadProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Check URL parameters
function checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryCheckbox = document.getElementById(`cat-${category}`);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
            applyFilters();
        }
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Mobile filters
    mobileFiltersBtn?.addEventListener('click', () => {
        filtersSidebar.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeFilters?.addEventListener('click', () => {
        filtersSidebar.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close filters on overlay click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('overlay') && filtersSidebar.classList.contains('active')) {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Price slider sync
    const maxPriceInput = document.getElementById('max-price');
    const priceSlider = document.getElementById('price-slider');
    
    maxPriceInput?.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value) || 500;
        priceSlider.value = Math.min(value, 500);
    });
}

// Reuse cart functions from main.js
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = window.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        window.cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showNotification('Product added to cart!');
    
    // Animate cart button
    const cartBtn = document.getElementById('cart-btn');
    cartBtn.classList.add('animate-bounce');
    setTimeout(() => cartBtn.classList.remove('animate-bounce'), 1000);
}

function toggleWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.indexOf(productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function quickView(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Create modal (same as main.js)
    const modal = document.createElement('div');
    modal.className = 'quick-view-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${product.name}</h3>
                <button class="close-modal" onclick="closeQuickView()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <div class="product-rating">
                        <div class="stars">${generateStars(product.rating)}</div>
                        <span class="rating-count">(${product.reviews} reviews)</span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">$${product.price}</span>
                        <span class="price-original">$${product.originalPrice}</span>
                    </div>
                    <p>${product.description}</p>
                    <div class="modal-actions">
                        <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <a href="product.html?id=${product.id}" class="btn btn-outline">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background-color: white;
        border-radius: 12px;
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
    `;
    
    const modalHeader = modal.querySelector('.modal-header');
    modalHeader.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1.5rem;
        border-bottom: 1px solid var(--border-color);
    `;
    
    const modalBody = modal.querySelector('.modal-body');
    modalBody.style.cssText = `
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        padding: 2rem;
    `;
    
    const modalImage = modal.querySelector('.modal-image img');
    modalImage.style.cssText = `
        width: 100%;
        height: auto;
        border-radius: 8px;
    `;
    
    const modalActions = modal.querySelector('.modal-actions');
    modalActions.style.cssText = `
        display: flex;
        gap: 1rem;
        margin-top: 1.5rem;
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    const modal = document.querySelector('.quick-view-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Cart functions (reuse from main.js)
// cart variable is declared in main.js as window.cart

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(window.cart));
}

function updateCartUI() {
    updateCartCount();
    updateCartItems();
    updateCartTotal();
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = window.cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateCartItems() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;

    if (window.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart" style="text-align: center; padding: 2rem;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; color: var(--text-light); margin-bottom: 1rem;"></i>
                <p style="color: var(--text-light);">Your cart is empty</p>
                <button class="btn btn-primary" onclick="closeCartSidebar()" style="margin-top: 1rem;">Continue Shopping</button>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = window.cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartTotal() {
    const cartTotal = document.getElementById('cart-total');
    if (cartTotal) {
        const total = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

function removeFromCart(productId) {
    window.cart = window.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = window.cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

function openCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar?.classList.add('active');
    overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    cartSidebar?.classList.remove('active');
    overlay?.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Initialize cart UI
updateCartUI();

// Cart sidebar event listeners
document.getElementById('cart-btn')?.addEventListener('click', openCartSidebar);
document.getElementById('close-cart')?.addEventListener('click', closeCartSidebar);
document.getElementById('overlay')?.addEventListener('click', closeCartSidebar);

// Mobile menu
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.getElementById('overlay');
    
    navMenu?.classList.toggle('active');
    overlay?.classList.toggle('active');
});

// Search
document.getElementById('search-btn')?.addEventListener('click', () => {
    // Reuse search functionality from main.js
    const searchModal = document.createElement('div');
    searchModal.className = 'search-modal';
    searchModal.innerHTML = `
        <div class="search-content">
            <div class="search-header">
                <input type="text" placeholder="Search products..." id="search-input" autofocus>
                <button class="close-search" onclick="closeSearch()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="search-results" id="search-results"></div>
        </div>
    `;
    
    searchModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.8);
        z-index: 2000;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 10vh;
    `;
    
    const searchContent = searchModal.querySelector('.search-content');
    searchContent.style.cssText = `
        background-color: white;
        border-radius: 12px;
        width: 90%;
        max-width: 600px;
        max-height: 80vh;
        overflow: hidden;
    `;
    
    const searchHeader = searchModal.querySelector('.search-header');
    searchHeader.style.cssText = `
        display: flex;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
    `;
    
    const searchInput = searchModal.querySelector('#search-input');
    searchInput.style.cssText = `
        flex: 1;
        border: none;
        outline: none;
        font-size: 1.2rem;
        padding: 0.5rem;
    `;
    
    const closeSearchBtn = searchModal.querySelector('.close-search');
    closeSearchBtn.style.cssText = `
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-light);
        margin-left: 1rem;
    `;
    
    document.body.appendChild(searchModal);
    searchInput.focus();
    
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const results = allProducts.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
        
        const searchResults = searchModal.querySelector('#search-results');
        if (results.length > 0) {
            searchResults.innerHTML = results.map(product => `
                <div class="search-result-item" onclick="window.location.href='product.html?id=${product.id}'">
                    <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                    <div style="flex: 1; margin-left: 1rem;">
                        <div style="font-weight: 600;">${product.name}</div>
                        <div style="color: var(--primary-color); font-weight: 500;">$${product.price}</div>
                    </div>
                </div>
            `).join('');
        } else {
            searchResults.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-light);">No products found</div>';
        }
    });
});

function closeSearch() {
    const searchModal = document.querySelector('.search-modal');
    if (searchModal) {
        searchModal.remove();
    }
}

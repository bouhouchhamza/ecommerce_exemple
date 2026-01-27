// Extended product data with additional details
const productDatabase = [
    {
        id: 1,
        name: "Premium Wireless Headphones",
        category: "electronics",
        price: 199.99,
        originalPrice: 299.99,
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1487215078520-e5cc772c4e2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        rating: 4.5,
        reviews: 128,
        badge: "Best Seller",
        description: "High-quality wireless headphones with noise cancellation and premium sound quality. Experience crystal-clear audio with active noise cancellation technology.",
        detailedDescription: "Immerse yourself in premium sound quality with our Premium Wireless Headphones. These headphones feature advanced active noise cancellation technology that blocks out unwanted ambient noise, allowing you to focus on your music, podcasts, or calls. The 40mm drivers deliver rich, balanced audio with deep bass and crisp highs. With up to 30 hours of battery life on a single charge, you can enjoy your audio all day long. The comfortable over-ear design with soft memory foam cushions ensures extended listening sessions without fatigue. Bluetooth 5.0 connectivity provides a stable connection up to 30 feet away, while the built-in microphone allows for clear hands-free calling.",
        features: ["sale", "bestseller"],
        colors: ["#000000", "#FFFFFF", "#FF0000", "#0000FF"],
        sizes: [],
        specifications: {
            "Brand": "AudioTech Pro",
            "Model": "WH-1000XM5",
            "Connectivity": "Bluetooth 5.0, 3.5mm jack",
            "Battery Life": "Up to 30 hours",
            "Charging Time": "3 hours",
            "Driver Size": "40mm",
            "Frequency Response": "4Hz - 40,000Hz",
            "Weight": "254g",
            "Warranty": "2 Years"
        },
        reviews: [
            {
                id: 1,
                name: "John Smith",
                avatar: "https://i.pravatar.cc/60?img=1",
                rating: 5,
                date: "2024-01-15",
                text: "Absolutely amazing headphones! The noise cancellation is incredible and the sound quality is pristine. Worth every penny.",
                helpful: 45
            },
            {
                id: 2,
                name: "Sarah Johnson",
                avatar: "https://i.pravatar.cc/60?img=2",
                rating: 4,
                date: "2024-01-10",
                text: "Great headphones with excellent sound quality. The battery life is impressive. Only minor complaint is they can get a bit warm after extended use.",
                helpful: 23
            },
            {
                id: 3,
                name: "Mike Chen",
                avatar: "https://i.pravatar.cc/60?img=3",
                rating: 5,
                date: "2024-01-05",
                text: "Best purchase I've made this year! The build quality is premium and they're very comfortable for long gaming sessions.",
                helpful: 18
            }
        ]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 349.99,
        originalPrice: 449.99,
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1619768314676-4a21ade25516?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        rating: 4.8,
        reviews: 89,
        badge: "New",
        description: "Advanced smartwatch with health monitoring, GPS, and smartphone integration.",
        detailedDescription: "Stay connected and track your fitness goals with our Smart Watch Pro. This feature-packed smartwatch offers comprehensive health monitoring including heart rate tracking, sleep analysis, and blood oxygen monitoring. The built-in GPS allows for accurate tracking of your runs and workouts without needing your phone. With a vibrant AMOLED display and customizable watch faces, you can personalize your look. The watch is water-resistant up to 50 meters, making it perfect for swimming and other water activities. Battery life lasts up to 7 days on a single charge, and it's compatible with both iOS and Android devices.",
        features: ["new"],
        colors: ["#000000", "#C0C0C0", "#FFD700", "#FF69B4"],
        sizes: ["42mm", "46mm"],
        specifications: {
            "Brand": "TechWatch",
            "Model": "Pro Series 5",
            "Display": "1.4\" AMOLED",
            "Battery Life": "Up to 7 days",
            "Water Resistance": "5ATM (50m)",
            "Connectivity": "Bluetooth 5.0, Wi-Fi, GPS",
            "Compatibility": "iOS 12+, Android 8+",
            "Sensors": "Heart rate, SpO2, Accelerometer, Gyroscope",
            "Weight": "45g (42mm), 52g (46mm)"
        },
        reviews: [
            {
                id: 1,
                name: "Emily Davis",
                avatar: "https://i.pravatar.cc/60?img=4",
                rating: 5,
                date: "2024-01-18",
                text: "This smartwatch exceeded my expectations! The health tracking features are accurate and the battery life is fantastic.",
                helpful: 32
            },
            {
                id: 2,
                name: "Robert Wilson",
                avatar: "https://i.pravatar.cc/60?img=5",
                rating: 4,
                date: "2024-01-12",
                text: "Great smartwatch with lots of features. The GPS is very accurate for tracking runs. Setup was easy and it syncs well with my phone.",
                helpful: 19
            }
        ]
    },
    {
        id: 3,
        name: "Designer Leather Jacket",
        category: "fashion",
        price: 289.99,
        originalPrice: 389.99,
        images: [
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1591045876435-349485c238a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        rating: 4.7,
        reviews: 56,
        badge: "Limited Edition",
        description: "Genuine leather jacket with modern design and premium craftsmanship.",
        detailedDescription: "Make a statement with our Designer Leather Jacket, crafted from 100% genuine leather with meticulous attention to detail. This jacket combines timeless style with modern design elements, featuring a slim fit silhouette and premium hardware. The soft leather interior ensures comfort while the exterior provides durability and style. Perfect for both casual and formal occasions, this jacket is a versatile addition to any wardrobe. The YKK zippers and reinforced stitching guarantee longevity, making this an investment piece that will last for years.",
        features: ["sale"],
        colors: ["#000000", "#8B4513", "#2F4F4F"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        specifications: {
            "Material": "100% Genuine Leather",
            "Lining": "Soft polyester",
            "Closure": "YKK zipper",
            "Pockets": "2 exterior, 2 interior",
            "Care": "Professional leather cleaning recommended",
            "Origin": "Made in Italy",
            "Weight": "1.2kg",
            "Fit": "Slim fit"
        },
        reviews: [
            {
                id: 1,
                name: "Alex Thompson",
                avatar: "https://i.pravatar.cc/60?img=6",
                rating: 5,
                date: "2024-01-20",
                text: "Absolutely stunning jacket! The leather quality is exceptional and the fit is perfect. Worth every penny.",
                helpful: 28
            }
        ]
    }
];

// State management
let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let quantity = 1;
let currentImageIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadProductFromUrl();
    initializeEventListeners();
});

// Load product from URL
function loadProductFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        currentProduct = productDatabase.find(p => p.id === productId);
        if (currentProduct) {
            loadProductDetails();
            loadRelatedProducts();
        } else {
            // Product not found, redirect to products page
            window.location.href = 'products.html';
        }
    } else {
        // No product ID, redirect to products page
        window.location.href = 'products.html';
    }
}

// Load product details
function loadProductDetails() {
    // Update page title and meta
    document.getElementById('product-title').textContent = `${currentProduct.name} - ShopHub`;
    document.getElementById('product-description').content = currentProduct.description;
    
    // Update breadcrumb
    document.getElementById('breadcrumb-category').textContent = currentProduct.category.charAt(0).toUpperCase() + currentProduct.category.slice(1);
    document.getElementById('breadcrumb-product').textContent = currentProduct.name;
    
    // Update product info
    document.getElementById('product-category').textContent = currentProduct.category.charAt(0).toUpperCase() + currentProduct.category.slice(1);
    document.getElementById('product-title-main').textContent = currentProduct.name;
    document.getElementById('rating-value').textContent = currentProduct.rating;
    document.getElementById('reviews-count').textContent = currentProduct.reviews;
    document.getElementById('current-price').textContent = `$${currentProduct.price}`;
    document.getElementById('original-price').textContent = `$${currentProduct.originalPrice}`;
    document.getElementById('product-description').textContent = currentProduct.description;
    document.getElementById('detailed-description').textContent = currentProduct.detailedDescription;
    
    // Calculate and display discount
    const discount = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
    document.getElementById('discount-badge').textContent = `${discount}% OFF`;
    
    // Load images
    loadProductImages();
    
    // Load rating stars
    loadRatingStars();
    
    // Load options
    loadProductOptions();
    
    // Load specifications
    loadSpecifications();
    
    // Load reviews
    loadReviews();
    
    // Update wishlist button
    updateWishlistButton();
}

// Load product images
function loadProductImages() {
    const mainImage = document.getElementById('main-image');
    const imageGallery = document.getElementById('image-gallery');
    
    // Set main image
    mainImage.src = currentProduct.images[0];
    mainImage.alt = currentProduct.name;
    
    // Load thumbnails
    imageGallery.innerHTML = currentProduct.images.map((image, index) => `
        <img src="${image}" alt="${currentProduct.name} - Image ${index + 1}" 
             class="thumbnail ${index === 0 ? 'active' : ''}" 
             onclick="changeMainImage(${index})">
    `).join('');
}

// Change main image
function changeMainImage(index) {
    currentImageIndex = index;
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    mainImage.src = currentProduct.images[index];
    
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

// Load rating stars
function loadRatingStars() {
    const productStars = document.getElementById('product-stars');
    const overallStars = document.getElementById('overall-stars');
    
    productStars.innerHTML = generateStars(currentProduct.rating);
    overallStars.innerHTML = generateStars(currentProduct.rating);
}

// Generate stars HTML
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

// Load product options
function loadProductOptions() {
    // Load colors
    if (currentProduct.colors && currentProduct.colors.length > 0) {
        const colorOptions = document.getElementById('color-options');
        const colorList = document.getElementById('color-list');
        
        colorOptions.style.display = 'block';
        colorList.innerHTML = currentProduct.colors.map((color, index) => `
            <div class="color-option ${index === 0 ? 'selected' : ''}" 
                 style="background-color: ${color};" 
                 onclick="selectColor('${color}', this)"
                 title="${getColorName(color)}"></div>
        `).join('');
        
        selectedColor = currentProduct.colors[0];
    }
    
    // Load sizes
    if (currentProduct.sizes && currentProduct.sizes.length > 0) {
        const sizeOptions = document.getElementById('size-options');
        const sizeList = document.getElementById('size-list');
        
        sizeOptions.style.display = 'block';
        sizeList.innerHTML = currentProduct.sizes.map((size, index) => `
            <div class="size-option ${index === 0 ? 'selected' : ''}" 
                 onclick="selectSize('${size}', this)">${size}</div>
        `).join('');
        
        selectedSize = currentProduct.sizes[0];
    }
}

// Get color name from hex
function getColorName(hex) {
    const colors = {
        '#000000': 'Black',
        '#FFFFFF': 'White',
        '#FF0000': 'Red',
        '#0000FF': 'Blue',
        '#C0C0C0': 'Silver',
        '#FFD700': 'Gold',
        '#FF69B4': 'Pink',
        '#8B4513': 'Brown',
        '#2F4F4F': 'Dark Gray'
    };
    return colors[hex] || hex;
}

// Select color
function selectColor(color, element) {
    selectedColor = color;
    document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}

// Select size
function selectSize(size, element) {
    selectedSize = size;
    document.querySelectorAll('.size-option').forEach(opt => opt.classList.remove('selected'));
    element.classList.add('selected');
}

// Load specifications
function loadSpecifications() {
    const specificationsList = document.getElementById('specifications-list');
    
    specificationsList.innerHTML = Object.entries(currentProduct.specifications).map(([key, value]) => `
        <div class="spec-item">
            <span class="spec-label">${key}:</span>
            <span class="spec-value">${value}</span>
        </div>
    `).join('');
}

// Load reviews
function loadReviews() {
    const totalReviews = document.getElementById('total-reviews');
    const overallRating = document.getElementById('overall-rating');
    const ratingBreakdown = document.getElementById('rating-breakdown');
    const reviewList = document.getElementById('review-list');
    
    totalReviews.textContent = currentProduct.reviews;
    overallRating.textContent = currentProduct.rating;
    
    // Calculate rating breakdown
    const ratingCounts = [0, 0, 0, 0, 0];
    currentProduct.reviews.forEach(review => {
        ratingCounts[Math.floor(review.rating) - 1]++;
    });
    
    ratingBreakdown.innerHTML = [5, 4, 3, 2, 1].map(rating => {
        const count = ratingCounts[rating - 1];
        const percentage = currentProduct.reviews > 0 ? (count / currentProduct.reviews) * 100 : 0;
        
        return `
            <div class="rating-bar">
                <span class="rating-bar-label">${rating}★</span>
                <div class="rating-bar-track">
                    <div class="rating-bar-fill" style="width: ${percentage}%"></div>
                </div>
                <span class="rating-bar-count">${count}</span>
            </div>
        `;
    }).join('');
    
    // Load review list
    reviewList.innerHTML = currentProduct.reviews.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="reviewer-info">
                    <img src="${review.avatar}" alt="${review.name}" class="reviewer-avatar">
                    <div class="reviewer-details">
                        <h4>${review.name}</h4>
                        <div class="review-date">${formatDate(review.date)}</div>
                    </div>
                </div>
                <div class="review-rating">
                    ${generateStars(review.rating)}
                </div>
            </div>
            <p class="review-text">${review.text}</p>
            <div class="review-helpful">
                <span>Helpful? (${review.helpful})</span>
                <button class="helpful-btn" onclick="markHelpful(${review.id})">
                    <i class="fas fa-thumbs-up"></i> Yes
                </button>
                <button class="helpful-btn" onclick="markHelpful(${review.id})">
                    <i class="fas fa-thumbs-down"></i> No
                </button>
            </div>
        </div>
    `).join('');
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Load related products
function loadRelatedProducts() {
    const relatedProducts = document.getElementById('related-products');
    const related = productDatabase.filter(p => 
        p.id !== currentProduct.id && p.category === currentProduct.category
    ).slice(0, 4);
    
    relatedProducts.innerHTML = related.map(product => `
        <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-current">$${product.price}</span>
                    <span class="price-original">$${product.originalPrice}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="event.stopPropagation(); addToCartFromRelated(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Tab switching
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Quantity controls
function increaseQuantity() {
    const input = document.getElementById('quantity-input');
    const currentValue = parseInt(input.value);
    if (currentValue < 10) {
        input.value = currentValue + 1;
        quantity = currentValue + 1;
    }
}

function decreaseQuantity() {
    const input = document.getElementById('quantity-input');
    const currentValue = parseInt(input.value);
    if (currentValue > 1) {
        input.value = currentValue - 1;
        quantity = currentValue - 1;
    }
}

// Add to cart
function addToCart() {
    if (!currentProduct) return;
    
    const existingItem = window.cart.find(item => 
        item.id === currentProduct.id && 
        item.color === selectedColor && 
        item.size === selectedSize
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        window.cart.push({
            ...currentProduct,
            color: selectedColor,
            size: selectedSize,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Product added to cart!');
    
    // Reset quantity
    document.getElementById('quantity-input').value = 1;
    quantity = 1;
}

// Add to cart from related products
function addToCartFromRelated(productId) {
    const product = productDatabase.find(p => p.id === productId);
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
}

// Buy now
function buyNow() {
    addToCart();
    window.location.href = 'checkout.html';
}

// Toggle wishlist
function toggleWishlist() {
    if (!currentProduct) return;
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const index = wishlist.indexOf(currentProduct.id);
    const wishlistBtn = document.getElementById('wishlist-btn');
    
    if (index > -1) {
        wishlist.splice(index, 1);
        wishlistBtn.classList.remove('active');
        wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
        showNotification('Removed from wishlist');
    } else {
        wishlist.push(currentProduct.id);
        wishlistBtn.classList.add('active');
        wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
        showNotification('Added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Update wishlist button
function updateWishlistButton() {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const wishlistBtn = document.getElementById('wishlist-btn');
    
    if (wishlist.includes(currentProduct.id)) {
        wishlistBtn.classList.add('active');
        wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
    }
}

// Mark review as helpful
function markHelpful(reviewId) {
    showNotification('Thank you for your feedback!');
}

// Initialize event listeners
function initializeEventListeners() {
    // Cart sidebar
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
            const results = productDatabase.filter(product => 
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );
            
            const searchResults = searchModal.querySelector('#search-results');
            if (results.length > 0) {
                searchResults.innerHTML = results.map(product => `
                    <div class="search-result-item" onclick="window.location.href='product.html?id=${product.id}'">
                        <img src="${product.images[0]}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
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
}

function closeSearch() {
    const searchModal = document.querySelector('.search-modal');
    if (searchModal) {
        searchModal.remove();
    }
}

// Cart functions (reuse from main.js)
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
            <img src="${item.images ? item.images[0] : item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>
                ${item.color ? `<div style="color: var(--text-light); font-size: 0.875rem;">Color: ${getColorName(item.color)}</div>` : ''}
                ${item.size ? `<div style="color: var(--text-light); font-size: 0.875rem;">Size: ${item.size}</div>` : ''}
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

// Initialize cart UI
updateCartUI();

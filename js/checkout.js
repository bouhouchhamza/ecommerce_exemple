// Checkout functionality
let cart = [];
let orderData = {};
let discountAmount = 0;
let shippingCost = 10.00;
let taxRate = 0.08; // 8% tax rate

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    initializeEventListeners();
    updateOrderSummary();
    checkCartEmpty();
});

// Load cart items
function loadCartItems() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.getElementById('cart-items-container');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to your cart before checkout.</p>
                <a href="products.html">Continue Shopping</a>
            </div>
        `;
        return;
    }
    
    let cartHTML = '<div class="order-items">';
    cart.forEach(item => {
        cartHTML += `
            <div class="order-item">
                <img src="${item.images ? item.images[0] : item.image}" alt="${item.name}" class="order-item-image">
                <div class="order-item-info">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-details">
                        Qty: ${item.quantity}
                        ${item.color ? ` • Color: ${getColorName(item.color)}` : ''}
                        ${item.size ? ` • Size: ${item.size}` : ''}
                    </div>
                </div>
                <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `;
    });
    cartHTML += '</div>';
    
    cartContainer.innerHTML = cartHTML;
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

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * taxRate;
    const total = subtotal + shippingCost + tax - discountAmount;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shippingCost.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('grand-total').textContent = `$${total.toFixed(2)}`;
    
    // Update discount display
    if (discountAmount > 0) {
        document.getElementById('discount-row').style.display = 'flex';
        document.getElementById('discount').textContent = `-$${discountAmount.toFixed(2)}`;
    } else {
        document.getElementById('discount-row').style.display = 'none';
    }
}

// Check if cart is empty
function checkCartEmpty() {
    if (cart.length === 0) {
        document.querySelector('.checkout-form').style.display = 'none';
        document.querySelector('.order-summary').style.display = 'none';
        document.querySelector('.checkout-steps').style.display = 'none';
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Payment method selection
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            updatePaymentDetails(this.value);
        });
    });
    
    // Form validation
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            placeOrder();
        }
    });
    
    // Card number formatting
    const cardNumber = document.getElementById('card-number');
    cardNumber.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    expiry.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
    
    // CVV formatting
    const cvv = document.getElementById('cvv');
    cvv.addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/\D/g, '');
    });
    
    // Phone number formatting
    const phone = document.getElementById('phone');
    phone.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
}

// Update payment details based on selected method
function updatePaymentDetails(method) {
    // Hide all payment details
    document.querySelectorAll('.payment-details').forEach(detail => {
        detail.classList.remove('show');
    });
    
    // Show selected payment details
    const selectedDetails = document.getElementById(`${method}-details`);
    if (selectedDetails) {
        selectedDetails.classList.add('show');
    }
    
    // Update payment method selection UI
    document.querySelectorAll('.payment-method').forEach(paymentMethod => {
        paymentMethod.classList.remove('selected');
    });
    
    document.querySelector(`input[value="${method}"]`).closest('.payment-method').classList.add('selected');
}

// Validate form
function validateForm() {
    let isValid = true;
    const requiredFields = [
        'first-name', 'last-name', 'email', 'phone', 
        'address', 'city', 'state', 'zip', 'country'
    ];
    
    // Validate required fields
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        const errorMessage = field.nextElementSibling;
        
        if (!field.value.trim()) {
            field.classList.add('error');
            errorMessage.classList.add('show');
            isValid = false;
        } else {
            field.classList.remove('error');
            errorMessage.classList.remove('show');
        }
    });
    
    // Validate email format
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value && !emailRegex.test(email.value)) {
        email.classList.add('error');
        email.nextElementSibling.classList.add('show');
        isValid = false;
    }
    
    // Validate payment method specific fields
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (paymentMethod === 'card') {
        const cardFields = ['card-number', 'expiry', 'cvv', 'cardholder-name'];
        cardFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            const errorMessage = field.nextElementSibling;
            
            if (!field.value.trim()) {
                field.classList.add('error');
                errorMessage.classList.add('show');
                isValid = false;
            } else {
                field.classList.remove('error');
                errorMessage.classList.remove('show');
            }
        });
        
        // Validate card number (basic check)
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        if (cardNumber.length < 13 || cardNumber.length > 19) {
            document.getElementById('card-number').classList.add('error');
            document.getElementById('card-number').nextElementSibling.classList.add('show');
            isValid = false;
        }
        
        // Validate expiry date
        const expiry = document.getElementById('expiry').value;
        if (expiry) {
            const [month, year] = expiry.split('/');
            const currentDate = new Date();
            const currentYear = currentDate.getFullYear() % 100;
            const currentMonth = currentDate.getMonth() + 1;
            
            if (parseInt(month) < 1 || parseInt(month) > 12) {
                document.getElementById('expiry').classList.add('error');
                document.getElementById('expiry').nextElementSibling.classList.add('show');
                isValid = false;
            } else if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
                document.getElementById('expiry').classList.add('error');
                document.getElementById('expiry').nextElementSibling.textContent = 'Card has expired';
                document.getElementById('expiry').nextElementSibling.classList.add('show');
                isValid = false;
            }
        }
        
        // Validate CVV
        const cvv = document.getElementById('cvv').value;
        if (cvv.length < 3 || cvv.length > 4) {
            document.getElementById('cvv').classList.add('error');
            document.getElementById('cvv').nextElementSibling.classList.add('show');
            isValid = false;
        }
    }
    
    return isValid;
}

// Apply promo code
function applyPromoCode() {
    const promoCode = document.getElementById('promo-code').value.trim().toUpperCase();
    
    if (!promoCode) {
        showNotification('Please enter a promo code');
        return;
    }
    
    // Sample promo codes
    const promoCodes = {
        'SAVE10': 0.10, // 10% off
        'SAVE20': 0.20, // 20% off
        'FREESHIP': 'shipping', // Free shipping
        'WELCOME': 0.15 // 15% off
    };
    
    if (promoCodes[promoCode]) {
        const discount = promoCodes[promoCode];
        
        if (discount === 'shipping') {
            shippingCost = 0;
            showNotification('Free shipping applied!');
        } else {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            discountAmount = subtotal * discount;
            showNotification(`${Math.round(discount * 100)}% discount applied!`);
        }
        
        updateOrderSummary();
        document.getElementById('promo-code').disabled = true;
        document.querySelector('.apply-btn').textContent = 'Applied';
        document.querySelector('.apply-btn').disabled = true;
    } else {
        showNotification('Invalid promo code');
    }
}

// Place order
function placeOrder() {
    if (!validateForm()) {
        showNotification('Please fill in all required fields correctly');
        return;
    }
    
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    
    if (paymentMethod === 'whatsapp') {
        sendWhatsAppOrder();
        return;
    }
    
    // Collect order data
    orderData = {
        customer: {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: {
                street: document.getElementById('address').value,
                city: document.getElementById('city').value,
                state: document.getElementById('state').value,
                zip: document.getElementById('zip').value,
                country: document.getElementById('country').value
            }
        },
        items: cart,
        payment: {
            method: paymentMethod,
            cardNumber: paymentMethod === 'card' ? document.getElementById('card-number').value : null,
            expiry: paymentMethod === 'card' ? document.getElementById('expiry').value : null,
            cardholderName: paymentMethod === 'card' ? document.getElementById('cardholder-name').value : null
        },
        totals: {
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            shipping: shippingCost,
            tax: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * taxRate,
            discount: discountAmount,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + shippingCost + (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * taxRate) - discountAmount
        },
        orderNotes: document.getElementById('order-notes').value,
        orderDate: new Date().toISOString(),
        orderId: 'ORD' + Date.now()
    };
    
    // Simulate order processing
    const placeOrderBtn = document.querySelector('.place-order-btn');
    placeOrderBtn.disabled = true;
    placeOrderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    setTimeout(() => {
        // Clear cart
        localStorage.removeItem('cart');
        
        // Show success message
        showOrderConfirmation();
        
        // Reset button
        placeOrderBtn.disabled = false;
        placeOrderBtn.innerHTML = '<i class="fas fa-lock"></i> Place Order';
    }, 2000);
}

// Send WhatsApp order
function sendWhatsAppOrder() {
    if (!validateForm()) {
        showNotification('Please fill in all required fields correctly');
        return;
    }
    
    const customerName = `${document.getElementById('first-name').value} ${document.getElementById('last-name').value}`;
    const customerPhone = document.getElementById('phone').value;
    const customerEmail = document.getElementById('email').value;
    const customerAddress = `${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} ${document.getElementById('zip').value}, ${document.getElementById('country').value}`;
    
    let orderMessage = `🛒 *New Order Request*\n\n`;
    orderMessage += `👤 *Customer Information*\n`;
    orderMessage += `Name: ${customerName}\n`;
    orderMessage += `Phone: ${customerPhone}\n`;
    orderMessage += `Email: ${customerEmail}\n`;
    orderMessage += `Address: ${customerAddress}\n\n`;
    
    orderMessage += `📦 *Order Items*\n`;
    cart.forEach((item, index) => {
        orderMessage += `${index + 1}. ${item.name}\n`;
        orderMessage += `   Quantity: ${item.quantity}\n`;
        orderMessage += `   Price: $${item.price}\n`;
        orderMessage += `   Total: $${(item.price * item.quantity).toFixed(2)}\n`;
        if (item.color) orderMessage += `   Color: ${getColorName(item.color)}\n`;
        if (item.size) orderMessage += `   Size: ${item.size}\n`;
        orderMessage += `\n`;
    });
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * taxRate;
    const total = subtotal + shippingCost + tax - discountAmount;
    
    orderMessage += `💰 *Order Summary*\n`;
    orderMessage += `Subtotal: $${subtotal.toFixed(2)}\n`;
    orderMessage += `Shipping: $${shippingCost.toFixed(2)}\n`;
    orderMessage += `Tax: $${tax.toFixed(2)}\n`;
    if (discountAmount > 0) {
        orderMessage += `Discount: -$${discountAmount.toFixed(2)}\n`;
    }
    orderMessage += `Total: $${total.toFixed(2)}\n\n`;
    
    if (document.getElementById('order-notes').value) {
        orderMessage += `📝 *Order Notes*\n`;
        orderMessage += `${document.getElementById('order-notes').value}\n\n`;
    }
    
    orderMessage += `*Order ID: ORD${Date.now()}*\n`;
    orderMessage += `*Date: ${new Date().toLocaleDateString()}*\n`;
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(orderMessage);
    const whatsappUrl = `https://wa.me/15551234567?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    showNotification('Opening WhatsApp to complete your order...');
    
    // Clear cart after a delay
    setTimeout(() => {
        localStorage.removeItem('cart');
        window.location.href = 'index.html';
    }, 3000);
}

// Show order confirmation
function showOrderConfirmation() {
    const confirmationHTML = `
        <div class="order-confirmation" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            z-index: 3000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        ">
            <div style="
                background-color: white;
                border-radius: 12px;
                padding: 3rem;
                text-align: center;
                max-width: 500px;
                width: 100%;
            ">
                <div style="
                    width: 80px;
                    height: 80px;
                    background-color: var(--secondary-color);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin: 0 auto 2rem;
                ">
                    <i class="fas fa-check" style="color: white; font-size: 2rem;"></i>
                </div>
                <h2 style="margin-bottom: 1rem; color: var(--text-dark);">Order Confirmed!</h2>
                <p style="color: var(--text-light); margin-bottom: 1rem;">
                    Thank you for your order. We've received your payment and will start processing your order right away.
                </p>
                <p style="margin-bottom: 2rem;">
                    <strong>Order ID:</strong> ${orderData.orderId}
                </p>
                <p style="margin-bottom: 2rem; color: var(--text-light);">
                    A confirmation email has been sent to ${orderData.customer.email} with your order details.
                </p>
                <button onclick="window.location.href='index.html'" style="
                    background-color: var(--primary-color);
                    color: white;
                    border: none;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                ">
                    Continue Shopping
                </button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', confirmationHTML);
}

// Show notification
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

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

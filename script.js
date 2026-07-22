// Gallery Filter
const tabButtons = document.querySelectorAll('.tab-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 10);
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Shop Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const shopItems = document.querySelectorAll('.shop-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        shopItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const mailtoLink = `mailto:artbysk2026@gmail.com?subject=Bokningsförfrågan från ${formData.get('name')}&body=`
            + `Namn: ${formData.get('name')}%0A`
            + `Email: ${formData.get('email')}%0A`
            + `Telefon: ${formData.get('phone')}%0A`
            + `Typ av Klient: ${formData.get('type')}%0A`
            + `Tema: ${formData.get('theme')}%0A`
            + `Plats/Adress: ${formData.get('location')}%0A`
            + `Väggstorlek: ${formData.get('roomSize')}%0A`
            + `Beskrivning: ${formData.get('description')}%0A`
            + `Tidplan: ${formData.get('timeline')}`;
        
        window.location.href = mailtoLink;
        alert('Tack för din bokningsförfrågan! Du kommer nu omdirigeras till din email.');
    });
}

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const mailtoLink = `mailto:artbysk2026@gmail.com?subject=${formData.get('subject')}&body=`
            + `Från: ${formData.get('name')}%0A`
            + `Email: ${formData.get('email')}%0A%0A`
            + `Meddelande:%0A${formData.get('message')}`;
        
        window.location.href = mailtoLink;
        alert('Tack för ditt meddelande! Du kommer nu omdirigeras till din email.');
    });
}

// Shopping Cart
let cart = [];
const cartDisplay = document.getElementById('cart');

if (cartDisplay) {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const item = this.closest('.shop-item');
            const product = {
                name: item.querySelector('h3').textContent,
                price: item.querySelector('.price').textContent,
            };
            
            cart.push(product);
            updateCart();
            alert(`${product.name} lades till i varukorgen!`);
        });
    });
}

function updateCart() {
    if (cart.length === 0) {
        cartDisplay.innerHTML = '<p>Din varukorg är tom</p>';
        return;
    }
    
    let cartHTML = '<table class="cart-table" style="width: 100%; border-collapse: collapse;"><tr style="border-bottom: 2px solid #d4af37;"><th style="text-align: left; padding: 10px;">Produkt</th><th style="text-align: right; padding: 10px;">Pris</th></tr>';
    
    let total = 0;
    cart.forEach((item, index) => {
        const price = parseInt(item.price.match(/\d+/)[0]);
        total += price;
        cartHTML += `<tr style="border-bottom: 1px solid #eee;"><td style="padding: 10px;">${item.name}</td><td style="text-align: right; padding: 10px;">${item.price}</td></tr>`;
    });
    
    cartHTML += `<tr style="border-top: 2px solid #d4af37;"><td style="padding: 10px; font-weight: bold;">Totalt</td><td style="text-align: right; padding: 10px; font-weight: bold; color: #d4af37;">${total} kr</td></tr></table>`;
    
    cartHTML += '<div style="margin-top: 20px; text-align: center;"><button onclick="checkout()" style="background: #d4af37; color: #1a1a1a; padding: 10px 30px; border: none; border-radius: 5px; font-weight: bold; cursor: pointer;">Gå till Checkout</button></div>';
    
    cartDisplay.innerHTML = cartHTML;
}

function checkout() {
    alert('Checkout-funktionalitet kommer snart! Du kan behöva ansluta en betalningsgateway.');
}

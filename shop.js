
// Premium e-commerce shop script for Ratna Electronics
document.addEventListener('DOMContentLoaded', function () {
    const products = [
        {
            id: 1,
            name: 'Samsung LED TV Motherboard',
            category: 'motherboard',
            price: 4500,
            stock: 'In Stock',
            rating: 4.9,
            badge: 'Best Seller',
            label: 'best',
            image: 'WhatsApp%20Image%202026-05-15%20at%2010.11.02%20AM.jpeg',
            description: 'Original Samsung LED TV motherboard with HDMI and USB ports for premium repair jobs.',
            specs: ['HDMI output', 'USB port support', 'LVDS connector', 'Ready-to-install'],
            featured: true
        },
        {
            id: 2,
            name: 'LG Power Supply Board',
            category: 'powerboard',
            price: 3200,
            stock: 'In Stock',
            rating: 4.8,
            badge: 'New Arrival',
            label: 'new',
            image: '',
            description: 'High-quality LG power board with surge protection and stable voltage output.',
            specs: ['High voltage regulation', 'Overload protection', 'Built-in capacitors', 'Plug-and-play'],
            featured: true
        },
        {
            id: 3,
            name: 'Sony T-Con Board',
            category: 'tcon',
            price: 2800,
            stock: 'Limited',
            rating: 4.7,
            badge: 'Limited Stock',
            label: 'limited',
            image: '',
            description: 'Timing control board for Sony TVs, engineered for crisp display timing and reliability.',
            specs: ['LVDS interface', 'High refresh support', 'Pixel sync', 'Durable design'],
            featured: true
        },
        {
            id: 4,
            name: 'Universal LED Driver Board',
            category: 'driver',
            price: 2100,
            stock: 'In Stock',
            rating: 4.6,
            badge: 'Best Seller',
            label: 'best',
            image: '',
            description: 'Reliable universal driver board for LED panels with adjustable output and safety protections.',
            specs: ['Adjustable voltage', 'Overload safety', 'Compact design', 'Wide compatibility'],
            featured: false
        },
        {
            id: 5,
            name: 'TV Repair IC Components Kit',
            category: 'component',
            price: 950,
            stock: 'In Stock',
            rating: 4.5,
            badge: 'New Arrival',
            label: 'new',
            image: '',
            description: 'Premium IC component kit for TV repair, including capacitors, diodes, and regulators.',
            specs: ['Premium capacitors', 'High reliability', 'Easy replacement', 'Complete kit'],
            featured: false
        },
        {
            id: 6,
            name: 'Smart TV Mainboard',
            category: 'smart',
            price: 6200,
            stock: 'Limited',
            rating: 4.8,
            badge: 'Limited Stock',
            label: 'limited',
            image: '',
            description: 'High-performance mainboard for smart TVs with network modules and firmware support.',
            specs: ['Wi-Fi enabled', 'App support', '4K output ready', 'Stable firmware'],
            featured: true
        }
    ];

    let cart = JSON.parse(localStorage.getItem('shopCart') || '[]');
    let filteredProducts = [...products];
    let activeCategory = 'all';
    let activeStock = 'all';
    let maxPrice = 8000;

    const productsGrid = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    const sortFilter = document.getElementById('sort-filter');
    const priceRange = document.getElementById('price-range');
    const priceDisplay = document.getElementById('price-display');
    const categoryPills = document.querySelectorAll('#category-pills .filter-pill');
    const stockPills = document.querySelectorAll('#stock-pills .filter-pill');
    const featuredTrack = document.querySelector('.featured-track');
    const featuredPrev = document.getElementById('featured-prev');
    const featuredNext = document.getElementById('featured-next');
    const productModal = document.getElementById('product-modal');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');
    const modalStock = document.getElementById('modal-stock');
    const modalStockBadge = document.getElementById('modal-stock-badge');
    const modalCategory = document.getElementById('modal-category');
    const modalWarranty = document.getElementById('modal-warranty');
    const modalSpecs = document.getElementById('modal-specs');
    const modalBadge = document.getElementById('modal-badge');
    const addToCartModal = document.getElementById('add-to-cart-modal');
    const whatsappOrderModal = document.getElementById('whatsapp-order-modal');
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCart = document.getElementById('close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');

    let currentModalIndex = 0;

    init();

    function init() {
        updatePriceDisplay(maxPrice);
        renderProducts();
        renderFeaturedProducts();
        updateCartCount();
        updateCartDisplay();
        attachEvents();
    }

    function attachEvents() {
        if (searchInput) {
            searchInput.addEventListener('input', debounce(handleFilters, 250));
        }
        if (sortFilter) {
            sortFilter.addEventListener('change', handleFilters);
        }
        if (priceRange) {
            priceRange.addEventListener('input', function () {
                maxPrice = Number(this.value);
                updatePriceDisplay(maxPrice);
                handleFilters();
            });
        }
        categoryPills.forEach(pill => pill.addEventListener('click', function () {
            setActivePill(categoryPills, this);
            activeCategory = this.dataset.category;
            handleFilters();
        }));
        stockPills.forEach(pill => pill.addEventListener('click', function () {
            setActivePill(stockPills, this);
            activeStock = this.dataset.stock;
            handleFilters();
        }));
        if (featuredPrev) featuredPrev.addEventListener('click', () => scrollFeatured(-1));
        if (featuredNext) featuredNext.addEventListener('click', () => scrollFeatured(1));
        if (lightboxClose) lightboxClose.addEventListener('click', closeModal);
        if (productModal) {
            productModal.addEventListener('click', function (event) {
                if (event.target === productModal) closeModal();
            });
        }
        if (addToCartModal) addToCartModal.addEventListener('click', function () {
            const product = products[currentModalIndex];
            addToCart(product);
        });
        if (whatsappOrderModal) whatsappOrderModal.addEventListener('click', function (event) {
            event.preventDefault();
            const product = products[currentModalIndex];
            openWhatsApp(`I would like to order ${product.name}.`);
        });
        if (lightboxPrev) lightboxPrev.addEventListener('click', function (event) { event.stopPropagation(); navigateModal('prev'); });
        if (lightboxNext) lightboxNext.addEventListener('click', function (event) { event.stopPropagation(); navigateModal('next'); });
        if (cartBtn) cartBtn.addEventListener('click', toggleCart);
        if (closeCart) closeCart.addEventListener('click', toggleCart);
        if (checkoutBtn) checkoutBtn.addEventListener('click', checkoutCart);
        document.addEventListener('keydown', function (event) {
            if (!productModal || !productModal.classList.contains('open')) return;
            if (event.key === 'Escape') closeModal();
            if (event.key === 'ArrowLeft') navigateModal('prev');
            if (event.key === 'ArrowRight') navigateModal('next');
        });
    }

    function handleFilters() {
        filterProducts();
        sortProducts();
        renderProducts();
        refreshAOS();
    }

    function filterProducts() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        filteredProducts = products.filter(product => {
            const matchesSearch = query === '' || product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
            const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
            const matchesStock = activeStock === 'all' || (activeStock === 'in' && product.stock === 'In Stock') || (activeStock === 'limited' && product.stock !== 'In Stock');
            const matchesPrice = product.price <= maxPrice;
            return matchesSearch && matchesCategory && matchesStock && matchesPrice;
        });
    }

    function sortProducts() {
        const sortBy = sortFilter ? sortFilter.value : 'featured';
        filteredProducts.sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            if (sortBy === 'rating') return b.rating - a.rating;
            return (b.featured === true) - (a.featured === true) || b.rating - a.rating || a.price - b.price;
        });
    }

    function renderProducts() {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';
        if (filteredProducts.length === 0) {
            productsGrid.innerHTML = '<div class="col-span-full text-center py-16 text-slate-400">No products matched your filters.</div>';
            return;
        }
        filteredProducts.forEach((product, index) => productsGrid.appendChild(createProductCard(product, index)));
    }

    function createProductCard(product) {
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
<div class="product-image">
    <img src="${product.image}" alt="${product.name}" loading="lazy">
    <span class="product-badge">${product.badge}</span>
    <span class="product-hover"></span>
    <div class="product-meta">
        <span><i class="fas fa-star text-sky-400"></i>${product.rating.toFixed(1)}</span>
    </div>
</div>

<div class="product-body">
    <div class="relative">
        <h3 class="product-title">${product.name}</h3>
        <span class="product-label ${product.label}">${product.badge}</span>
    </div>

    <div class="product-price">Rs ${product.price.toLocaleString()}</div>

    <div class="product-stock ${product.stock === 'In Stock' ? 'in-stock' : 'limited'}">
        ${product.stock}
    </div>

    <p class="product-text">${product.description}</p>

    <div class="product-footer">
        <button class="btn-primary w-full py-3 rounded-full order-whatsapp">
            <i class="fab fa-whatsapp mr-2"></i>Order on WhatsApp
        </button>
    </div>
</div>
`;

    // WhatsApp order button
    card.querySelector('.order-whatsapp').addEventListener('click', () => {
        const message = `Hello, I want to order:\n\n*${product.name}*\nPrice: Rs ${product.price}\n\nPlease confirm availability.`;
        const url = `https://wa.me/9779851216859?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });

    return card;
}

    function showProductModal(indexOrProduct) {
        const product = typeof indexOrProduct === 'number' ? filteredProducts[indexOrProduct] : indexOrProduct;
        currentModalIndex = filteredProducts.indexOf(product);
        if (!product || !productModal) return;
        modalImage.src = product.image;
        modalTitle.textContent = product.name;
        modalDescription.textContent = product.description;
        modalPrice.textContent = `Rs ${product.price.toLocaleString()}`;
        modalStock.textContent = product.stock === 'In Stock' ? 'Available now' : 'Limited stock available';
        modalStockBadge.textContent = product.stock === 'In Stock' ? 'In Stock' : 'Limited Stock';
        modalCategory.textContent = product.category.replace(/(\b[a-z])/g, char => char.toUpperCase());
        modalWarranty.textContent = product.warranty || 'Standard warranty included';
        modalBadge.textContent = product.badge;
        modalBadge.className = `product-label ${product.label}`;
        modalSpecs.innerHTML = product.specs.map(spec => `<li>${spec}</li>`).join('');
        whatsappOrderModal.href = `https://wa.me/9779851216859?text=${encodeURIComponent('I would like to order ' + product.name)}`;
        productModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!productModal) return;
        productModal.classList.remove('open');
        document.body.style.overflow = 'auto';
    }

    function navigateModal(direction) {
        const visibleIndexes = filteredProducts.map((_, idx) => idx);
        const current = visibleIndexes.indexOf(currentModalIndex);
        if (current === -1) return;
        const next = direction === 'next' ? (current + 1) % visibleIndexes.length : (current - 1 + visibleIndexes.length) % visibleIndexes.length;
        showProductModal(next);
    }

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('shopCart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
        showToast(`${product.name} added to cart!`, 'success');
    }

    function updateCartCount() {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCount) cartCount.textContent = total;
    }

    function toggleCart() {
        if (!cartSidebar) return;
        cartSidebar.classList.toggle('translate-x-full');
        updateCartDisplay();
    }

    function updateCartDisplay() {
        if (!cartItems || !cartTotal) return;
        cartItems.innerHTML = '';
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-slate-400 text-center py-8">Your cart is empty</p>';
            cartTotal.textContent = 'Rs 0';
            return;
        }
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
            const itemCard = document.createElement('div');
            itemCard.className = 'p-4 rounded-3xl bg-slate-900 border border-slate-700';
            itemCard.innerHTML = `
                <div class="flex items-center justify-between gap-3 mb-3">
                    <div>
                        <h4 class="font-semibold text-sm">${item.name}</h4>
                        <p class="text-slate-400 text-xs">Rs ${item.price.toLocaleString()}</p>
                    </div>
                    <span class="text-sky-400 font-bold">Rs ${(item.price * item.quantity).toLocaleString()}</span>
                </div>
                <div class="flex items-center justify-between gap-3 text-slate-300">
                    <div class="flex items-center gap-2">
                        <button class="text-slate-400 hover:text-white decrease-qty" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                        <span class="font-semibold">${item.quantity}</span>
                        <button class="text-slate-400 hover:text-white increase-qty" data-id="${item.id}"><i class="fas fa-plus"></i></button>
                    </div>
                    <button class="text-red-500 hover:text-red-400 remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            `;
            cartItems.appendChild(itemCard);
        });
        cartTotal.textContent = `Rs ${total.toLocaleString()}`;
        cartItems.querySelectorAll('.increase-qty').forEach(btn => btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id, 10), 1)));
        cartItems.querySelectorAll('.decrease-qty').forEach(btn => btn.addEventListener('click', () => updateQuantity(parseInt(btn.dataset.id, 10), -1)));
        cartItems.querySelectorAll('.remove-item').forEach(btn => btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id, 10))));
    }

    function updateQuantity(id, change) {
        const item = cart.find(entry => entry.id === id);
        if (!item) return;
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
        localStorage.setItem('shopCart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem('shopCart', JSON.stringify(cart));
        updateCartCount();
        updateCartDisplay();
        showToast('Item removed from cart', 'error');
    }

    function checkoutCart() {
        if (cart.length === 0) {
            showToast('Your cart is empty!', 'error');
            return;
        }
        const messageLines = cart.map(item => `${item.name} x${item.quantity} - Rs ${item.price * item.quantity}`);
        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const message = `Order details:\n${messageLines.join('\n')}\n\nTotal: Rs ${total.toLocaleString()}`;
        openWhatsApp(message);
    }

    function renderFeaturedProducts() {
        if (!featuredTrack) return;
        featuredTrack.innerHTML = '';
        const featured = products.filter(item => item.featured);
        featured.forEach((product, index) => {
            const slide = document.createElement('div');
            slide.className = 'slider-card glass p-6 rounded-[32px] min-w-[300px]';
            slide.innerHTML = `
                <div class="relative overflow-hidden rounded-[32px] mb-6 bg-slate-900">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-56 object-cover transition-transform duration-500 hover:scale-105">
                    <span class="product-label ${product.label} absolute top-4 right-4">${product.badge}</span>
                </div>
                <div>
                    <span class="text-sky-400 text-xs uppercase tracking-[0.3em] mb-3 inline-block">${product.category}</span>
                    <h3 class="text-2xl font-semibold mb-3">${product.name}</h3>
                    <p class="text-slate-400 mb-5">${product.description}</p>
                    <div class="flex items-center justify-between mb-5">
                        <span class="text-sky-300 text-2xl font-bold">Rs ${product.price.toLocaleString()}</span>
                        <span class="text-slate-400">${product.rating} ★</span>
                    </div>
                    <button class="btn-primary w-full py-3 rounded-full view-featured" data-index="${index}">View Product</button>
                </div>
            `;
            slide.querySelector('.view-featured').addEventListener('click', () => showProductModal(product));
            featuredTrack.appendChild(slide);
        });
    }

    function scrollFeatured(direction) {
        if (!featuredTrack) return;
        featuredTrack.scrollBy({ left: direction * 340, behavior: 'smooth' });
    }

    function setActivePill(group, selected) {
        group.forEach(item => item.classList.remove('active'));
        selected.classList.add('active');
    }

    function updatePriceDisplay(price) {
        if (priceDisplay) priceDisplay.textContent = `Rs ${price.toLocaleString()}`;
    }

    function showToast(message, type = 'info') {
        if (window.showToast) return window.showToast(message, type);
        console.log(message);
    }

    function openWhatsApp(message) {
        if (window.openWhatsApp) return window.openWhatsApp(message);
        const url = `https://wa.me/9779851216859?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }

    function debounce(fn, delay) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    function refreshAOS() {
        if (window.AOS) window.AOS.refresh();
    }
});

// Common JavaScript for Ratna Electronics website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.documentElement.classList.toggle('dark');
            const icon = this.querySelector('i');
            if (document.documentElement.classList.contains('dark')) {
                icon.className = 'fas fa-sun';
                localStorage.setItem('theme', 'dark');
            } else {
                icon.className = 'fas fa-moon';
                localStorage.setItem('theme', 'light');
            }
        });

        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.documentElement.classList.add('dark');
            themeToggle.querySelector('i').className = 'fas fa-sun';
        }
    }

    // Counter animation for statistics
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-count'));
                    let current = 0;
                    const increment = target / 100;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 20);
                }
            });
        });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-toggle') || document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-times');
                }
            });
        });
    }

    // Toast notification system
    window.showToast = function(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => document.body.removeChild(toast), 300);
        }, 3000);
    };

    // Loading animation
    window.showLoading = function(element) {
        element.classList.add('loading');
    };

    window.hideLoading = function(element) {
        element.classList.remove('loading');
    };

    // Form validation helper
    window.validateForm = function(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                input.style.borderColor = '#10b981';
            }
        });

        return isValid;
    };

    // WhatsApp integration
    window.openWhatsApp = function(message = '') {
        const phone = '9779851216859';
        const url = `https://wa.me/${phone}${message ? '?text=' + encodeURIComponent(message) : ''}`;
        window.open(url, '_blank');
    };

    // Shop modal and filtering
    const productModal = document.getElementById('product-modal');
    const modalTitle = document.querySelector('.modal-title');
    const modalDescription = document.querySelector('.modal-description');
    const modalPrice = document.querySelector('.modal-price');
    const modalStock = document.querySelector('.modal-stock');
    const modalImage = document.querySelector('.modal-image');
    const modalOrder = document.getElementById('modal-order');
    const modalAdd = document.getElementById('modal-add');
    const shopGrid = document.querySelector('.shop-grid');
    const productCards = shopGrid ? Array.from(shopGrid.querySelectorAll('.product-card')) : [];
    const shopSearch = document.getElementById('shop-search');
    const filterButtons = document.querySelectorAll('.filter-pill:not(.stock-pill)');
    const stockButtons = document.querySelectorAll('.stock-pill');
    const sortSelect = document.getElementById('shop-sort');

    function closeModal() {
        if (productModal) {
            productModal.classList.add('hidden');
        }
        document.body.classList.remove('overflow-hidden');
    }

    function openModal(card) {
        if (!productModal || !card) return;

        const name = card.dataset.name || 'Product';
        const description = card.dataset.description || '';
        const price = card.dataset.price ? `Rs ${parseInt(card.dataset.price).toLocaleString()}` : '';
        const stock = card.dataset.stock === 'limited' ? 'Limited Stock' : 'In Stock';
        const icon = card.querySelector('.product-image i')?.cloneNode(true);

        modalTitle.textContent = name;
        modalDescription.textContent = description;
        modalPrice.textContent = price;
        modalStock.textContent = stock;
        modalImage.innerHTML = '';

        if (icon) {
            modalImage.appendChild(icon);
        }

        modalOrder.onclick = function() {
            window.openWhatsApp(`I want to order ${name}`);
        };

        modalAdd.onclick = function() {
            window.showToast(`${name} added to cart`, 'success');
        };

        productModal.classList.remove('hidden');
        document.body.classList.add('overflow-hidden');
    }

    function applyShopFilters() {
        if (!shopGrid) return;

        const searchText = shopSearch ? shopSearch.value.trim().toLowerCase() : '';
        const activeCategory = document.querySelector('.filter-pill.active:not(.stock-pill)')?.dataset.filter || 'all';
        const activeStock = document.querySelector('.stock-pill.active')?.dataset.filter || 'all';

        productCards.forEach(card => {
            const name = card.dataset.name.toLowerCase();
            const category = card.dataset.category;
            const stock = card.dataset.stock;
            const matchesSearch = !searchText || name.includes(searchText);
            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesStock = activeStock === 'all' || stock === activeStock;

            card.style.display = matchesSearch && matchesCategory && matchesStock ? '' : 'none';
        });
    }

    function sortShopProducts() {
        if (!shopGrid || !sortSelect) return;

        const sortBy = sortSelect.value;
        const sorted = productCards.slice();

        if (sortBy === 'price-asc') {
            sorted.sort((a, b) => parseInt(a.dataset.price, 10) - parseInt(b.dataset.price, 10));
        } else if (sortBy === 'price-desc') {
            sorted.sort((a, b) => parseInt(b.dataset.price, 10) - parseInt(a.dataset.price, 10));
        } else if (sortBy === 'stock') {
            const order = { in: 0, limited: 1 };
            sorted.sort((a, b) => order[a.dataset.stock] - order[b.dataset.stock]);
        }

        sorted.forEach(card => shopGrid.appendChild(card));
    }

    document.querySelectorAll('.product-quickview').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.product-card');
            openModal(card);
        });
    });

    document.querySelectorAll('.product-order').forEach(button => {
        button.addEventListener('click', function() {
            const message = this.dataset.message || '';
            window.openWhatsApp(message);
        });
    });

    document.querySelectorAll('.product-addcart').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const name = card?.dataset.name || 'Product';
            window.showToast(`${name} added to cart`, 'success');
        });
    });

    if (shopSearch) {
        shopSearch.addEventListener('input', applyShopFilters);
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            applyShopFilters();
        });
    });

    stockButtons.forEach(button => {
        button.addEventListener('click', function() {
            stockButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            applyShopFilters();
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortShopProducts();
        });
    }

    if (modalOrder) {
        modalOrder.addEventListener('click', function() {
            closeModal();
        });
    }

    if (productModal) {
        productModal.addEventListener('click', function(event) {
            if (event.target === productModal) {
                closeModal();
            }
        });
    }

    const modalClose = document.getElementById('product-modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    // Lazy loading for images (if any)
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));

    // Performance optimization: Debounce scroll events
    let scrollTimer;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function() {
            // Handle scroll-based animations or effects here
        }, 16);
    });

    // Service worker registration (for PWA if needed)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            // navigator.serviceWorker.register('/sw.js');
        });
    }
});
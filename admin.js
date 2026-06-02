// Admin dashboard functionality for Ratna Electronics

document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageTitle = document.getElementById('page-title');

    // Content sections
    const sections = {
        'dashboard': document.getElementById('dashboard-content'),
        'products': document.getElementById('products-content'),
        'inquiries': document.getElementById('inquiries-content'),
        'analytics': document.getElementById('analytics-content'),
        'settings': document.getElementById('settings-content')
    };

    // Sidebar toggle functionality
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            if (sidebar) {
                sidebar.classList.toggle('collapsed');
            }
            if (mainContent) {
                mainContent.classList.toggle('expanded');
            }

            // Update toggle icon
            const icon = this.querySelector('i');
            if (icon) {
                icon.className = sidebar.classList.contains('collapsed') ? 'fas fa-bars' : 'fas fa-times';
            }
        });
    }

    // Navigation functionality
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding content
            const target = this.getAttribute('href').substring(1); // Remove #
            showSection(target);
        });
    });

    function showSection(sectionName) {
        // Hide all sections
        Object.values(sections).forEach(section => {
            if (section) section.classList.add('hidden');
        });

        // Show target section
        if (sections[sectionName]) {
            sections[sectionName].classList.remove('hidden');
        }

        // Update page title
        if (pageTitle) {
            const titles = {
                'dashboard': 'Dashboard',
                'products': 'Product Management',
                'inquiries': 'Customer Inquiries',
                'analytics': 'Analytics',
                'settings': 'Settings'
            };
            pageTitle.textContent = titles[sectionName] || 'Dashboard';
        }

        // Re-initialize AOS for new content
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    // Sample data for demonstration
    const sampleProducts = [
        { id: 1, name: 'Samsung LED TV Motherboard', category: 'Motherboard', price: 4500, stock: 'In Stock' },
        { id: 2, name: 'LG LED TV Power Supply Board', category: 'Power Board', price: 3200, stock: 'In Stock' },
        { id: 3, name: 'Sony LCD T-Con Board', category: 'T-Con Board', price: 2800, stock: 'In Stock' },
        { id: 4, name: 'Universal LED Backlight Strips', category: 'Component', price: 1200, stock: 'In Stock' }
    ];

    const sampleInquiries = [
        {
            id: 1,
            name: 'Ram Prasad',
            service: 'LED TV Repair',
            message: 'My Samsung LED TV is not turning on. Can you help?',
            status: 'Pending',
            time: '2 hours ago'
        },
        {
            id: 2,
            name: 'Sita Kumari',
            service: 'Spare Parts',
            message: 'I need a power supply board for LG TV model 32LF5800.',
            status: 'Completed',
            time: '1 day ago'
        }
    ];

    // Load sample data
    loadProductsTable();
    loadInquiries();

    // Products table functionality
    function loadProductsTable() {
        const tableBody = document.querySelector('#products-content tbody');
        if (!tableBody) return;

        tableBody.innerHTML = '';

        sampleProducts.forEach(product => {
            const row = document.createElement('tr');
            row.className = 'border-b border-gray-200 dark:border-gray-700';
            row.innerHTML = `
                <td class="py-3 px-4">${product.name}</td>
                <td class="py-3 px-4">${product.category}</td>
                <td class="py-3 px-4">Rs ${product.price.toLocaleString()}</td>
                <td class="py-3 px-4">
                    <span class="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">${product.stock}</span>
                </td>
                <td class="py-3 px-4">
                    <button class="text-blue-600 hover:text-blue-800 mr-2 edit-product" data-id="${product.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-red-600 hover:text-red-800 delete-product" data-id="${product.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        // Add event listeners for edit/delete buttons
        document.querySelectorAll('.edit-product').forEach(btn => {
            btn.addEventListener('click', (e) => editProduct(e.target.closest('button').dataset.id));
        });

        document.querySelectorAll('.delete-product').forEach(btn => {
            btn.addEventListener('click', (e) => deleteProduct(e.target.closest('button').dataset.id));
        });
    }

    function editProduct(id) {
        const product = sampleProducts.find(p => p.id == id);
        if (product) {
            showToast(`Editing ${product.name}`, 'info');
            // Implement edit modal/form here
        }
    }

    function deleteProduct(id) {
        const product = sampleProducts.find(p => p.id == id);
        if (product && confirm(`Are you sure you want to delete ${product.name}?`)) {
            const index = sampleProducts.findIndex(p => p.id == id);
            if (index > -1) {
                sampleProducts.splice(index, 1);
                loadProductsTable();
                showToast('Product deleted successfully', 'success');
            }
        }
    }

    // Inquiries functionality
    function loadInquiries() {
        const inquiriesContainer = document.querySelector('#inquiries-content .space-y-4');
        if (!inquiriesContainer) return;

        inquiriesContainer.innerHTML = '';

        sampleInquiries.forEach(inquiry => {
            const inquiryCard = document.createElement('div');
            inquiryCard.className = 'glass p-6 rounded-xl';
            inquiryCard.innerHTML = `
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <h3 class="font-bold">${inquiry.name}</h3>
                        <p class="text-gray-600 dark:text-gray-300">${inquiry.service} - ${inquiry.time}</p>
                    </div>
                    <span class="bg-${inquiry.status === 'Pending' ? 'yellow' : 'green'}-100 text-${inquiry.status === 'Pending' ? 'yellow' : 'green'}-800 px-3 py-1 rounded-full text-sm">${inquiry.status}</span>
                </div>
                <p class="mb-4">${inquiry.message}</p>
                <div class="flex space-x-2">
                    <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm reply-inquiry" data-id="${inquiry.id}">
                        Reply
                    </button>
                    <button class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm mark-complete" data-id="${inquiry.id}">
                        Mark Complete
                    </button>
                </div>
            `;
            inquiriesContainer.appendChild(inquiryCard);
        });

        // Add event listeners
        document.querySelectorAll('.reply-inquiry').forEach(btn => {
            btn.addEventListener('click', (e) => replyToInquiry(e.target.closest('button').dataset.id));
        });

        document.querySelectorAll('.mark-complete').forEach(btn => {
            btn.addEventListener('click', (e) => markInquiryComplete(e.target.closest('button').dataset.id));
        });
    }

    function replyToInquiry(id) {
        const inquiry = sampleInquiries.find(i => i.id == id);
        if (inquiry) {
            const message = `Regarding your inquiry about ${inquiry.service}: ${inquiry.message}`;
            openWhatsApp(message);
        }
    }

    function markInquiryComplete(id) {
        const inquiry = sampleInquiries.find(i => i.id == id);
        if (inquiry) {
            inquiry.status = 'Completed';
            loadInquiries();
            showToast('Inquiry marked as completed', 'success');
        }
    }

    // Quick actions
    const quickActions = document.querySelectorAll('#dashboard-content .bg-blue-600, #dashboard-content .bg-green-600, #dashboard-content .bg-purple-600');
    quickActions.forEach(action => {
        action.addEventListener('click', function() {
            const actionText = this.textContent.trim();
            showToast(`${actionText} clicked!`, 'info');

            // Simulate action
            switch (actionText) {
                case 'Add New Product':
                    showSection('products');
                    break;
                case 'Upload Images':
                    // Implement file upload
                    break;
                case 'View Reports':
                    showSection('analytics');
                    break;
            }
        });
    });

    // Settings functionality
    const settingsForm = document.querySelector('#settings-content form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const settings = Object.fromEntries(formData.entries());

            // Save settings (simulate)
            localStorage.setItem('adminSettings', JSON.stringify(settings));
            showToast('Settings saved successfully!', 'success');
        });

        // Load saved settings
        const savedSettings = localStorage.getItem('adminSettings');
        if (savedSettings) {
            const settings = JSON.parse(savedSettings);
            Object.keys(settings).forEach(key => {
                const input = document.getElementById(key);
                if (input) {
                    input.value = settings[key];
                }
            });
        }
    }

    // Analytics charts (placeholder)
    function updateCharts() {
        // This would integrate with a charting library like Chart.js
        console.log('Charts would be updated here');
    }

    // Real-time updates simulation
    setInterval(() => {
        // Simulate real-time data updates
        const stats = document.querySelectorAll('.stat-card .text-2xl');
        stats.forEach(stat => {
            const currentValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
            const newValue = currentValue + Math.floor(Math.random() * 10) - 5;
            if (newValue > 0) {
                stat.textContent = newValue.toLocaleString();
            }
        });
    }, 30000); // Update every 30 seconds

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + B to toggle sidebar
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            sidebarToggle.click();
        }

        // Number keys for navigation
        if (e.key >= '1' && e.key <= '5') {
            const index = parseInt(e.key) - 1;
            const links = Array.from(navLinks);
            if (links[index]) {
                links[index].click();
            }
        }
    });

    // Export functionality
    window.exportData = function(type) {
        let data;
        let filename;

        switch (type) {
            case 'products':
                data = sampleProducts;
                filename = 'products.json';
                break;
            case 'inquiries':
                data = sampleInquiries;
                filename = 'inquiries.json';
                break;
            default:
                return;
        }

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showToast(`${type} data exported successfully`, 'success');
    };

    // Utility functions
    function showToast(message, type) {
        if (window.showToast) {
            window.showToast(message, type);
        }
    }

    function openWhatsApp(message) {
        if (window.openWhatsApp) {
            window.openWhatsApp(message);
        }
    }

    // Initialize dashboard
    showSection('dashboard');
});
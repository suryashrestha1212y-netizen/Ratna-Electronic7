// Contact form functionality for Ratna Electronics

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!validateForm(this)) {
                showToast('Please fill in all required fields', 'error');
                return;
            }

            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            showLoading(submitBtn);

            // Collect form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Hide loading state
                hideLoading(submitBtn);
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;

                // Show success message
                showToast('Message sent successfully! We\'ll get back to you soon.', 'success');

                // Reset form
                this.reset();

                // Clear validation styles
                this.querySelectorAll('input, textarea, select').forEach(input => {
                    input.style.borderColor = '';
                });

                // Send WhatsApp message as backup
                const whatsappMessage = `New Inquiry:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\nMessage: ${data.message}`;
                openWhatsApp(whatsappMessage);

            }, 2000); // Simulate 2 second delay
        });
    }

    // Real-time validation
    document.querySelectorAll('#contact-form input, #contact-form textarea, #contact-form select').forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.style.borderColor = '#ef4444';
            } else {
                this.style.borderColor = '#10b981';
            }
        });

        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(239, 68, 68)' && this.value.trim()) {
                this.style.borderColor = '#10b981';
            }
        });
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove any non-digit characters
            let value = this.value.replace(/\D/g, '');

            // Format as Nepali phone number
            if (value.startsWith('977')) {
                value = value.substring(3);
            }

            if (value.length <= 10) {
                if (value.length > 6) {
                    value = value.substring(0, 6) + '-' + value.substring(6);
                }
                if (value.length > 2) {
                    value = value.substring(0, 2) + '-' + value.substring(2);
                }
            }

            this.value = value;
        });
    }

    // Service selection enhancement
    const serviceSelect = document.getElementById('service');
    if (serviceSelect) {
        serviceSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const serviceDetails = {
                'led-repair': {
                    description: 'LED TV repair services include backlight replacement, panel repair, and software updates.',
                    estimatedTime: '2-3 days',
                    warranty: '6 months'
                },
                'lcd-repair': {
                    description: 'LCD TV repair services include panel replacement, inverter repair, and color calibration.',
                    estimatedTime: '2-4 days',
                    warranty: '6 months'
                },
                'motherboard': {
                    description: 'Motherboard repair and replacement with component-level diagnostics.',
                    estimatedTime: '3-5 days',
                    warranty: '6 months'
                },
                'power-supply': {
                    description: 'Power supply board repair and capacitor replacement services.',
                    estimatedTime: '1-2 days',
                    warranty: '6 months'
                },
                'tcon': {
                    description: 'T-Con board repair and timing controller replacement.',
                    estimatedTime: '2-3 days',
                    warranty: '6 months'
                },
                'spare-parts': {
                    description: 'Genuine spare parts for all TV models with fast delivery.',
                    estimatedTime: 'Same day',
                    warranty: '1 year'
                }
            };

            // Remove existing service info
            const existingInfo = document.querySelector('.service-info');
            if (existingInfo) {
                existingInfo.remove();
            }

            if (this.value && serviceDetails[this.value]) {
                const info = serviceDetails[this.value];
                const infoDiv = document.createElement('div');
                infoDiv.className = 'service-info glass p-4 rounded-lg mt-4';
                infoDiv.innerHTML = `
                    <h4 class="font-semibold mb-2">Service Details</h4>
                    <p class="text-sm text-gray-600 dark:text-gray-300 mb-2">${info.description}</p>
                    <div class="flex gap-4 text-sm">
                        <span><strong>Estimated Time:</strong> ${info.estimatedTime}</span>
                        <span><strong>Warranty:</strong> ${info.warranty}</span>
                    </div>
                `;

                this.parentNode.appendChild(infoDiv);
            }
        });
    }

    // Map interaction (if Google Maps is embedded)
    const mapIframe = document.querySelector('#map iframe');
    if (mapIframe) {
        mapIframe.addEventListener('load', function() {
            console.log('Map loaded successfully');
        });
    }

    // Quick contact buttons
    document.querySelectorAll('.contact-method').forEach(button => {
        button.addEventListener('click', function() {
            const method = this.dataset.method;
            const message = this.dataset.message || '';

            switch (method) {
                case 'whatsapp':
                    openWhatsApp(message);
                    break;
                case 'phone':
                    window.location.href = 'tel:+9779851216859';
                    break;
                case 'email':
                    window.location.href = 'mailto:info@ratnaelectronics.com';
                    break;
            }
        });
    });

    // Business hours display
    function updateBusinessHours() {
        const now = new Date();
        const day = now.getDay(); // 0 = Sunday, 6 = Saturday
        const hour = now.getHours();

        const hoursDisplay = document.querySelector('.business-hours-status');
        if (hoursDisplay) {
            let status = 'Closed';
            let statusClass = 'text-red-600';

            // Sunday - Friday: 9 AM - 6 PM
            if (day >= 1 && day <= 5 && hour >= 9 && hour < 18) {
                status = 'Open';
                statusClass = 'text-green-600';
            }
            // Saturday: 9 AM - 4 PM
            else if (day === 6 && hour >= 9 && hour < 16) {
                status = 'Open';
                statusClass = 'text-green-600';
            }

            hoursDisplay.textContent = status;
            hoursDisplay.className = `font-semibold ${statusClass}`;
        }
    }

    // Update business hours on load and every minute
    updateBusinessHours();
    setInterval(updateBusinessHours, 60000);

    // Form persistence (save draft in localStorage)
    function saveFormDraft() {
        const formData = new FormData(contactForm);
        const draft = {};
        for (let [key, value] of formData.entries()) {
            draft[key] = value;
        }
        localStorage.setItem('contactFormDraft', JSON.stringify(draft));
    }

    function loadFormDraft() {
        const draft = localStorage.getItem('contactFormDraft');
        if (draft) {
            const data = JSON.parse(draft);
            Object.keys(data).forEach(key => {
                const input = document.getElementById(key);
                if (input) {
                    input.value = data[key];
                }
            });
        }
    }

    // Save draft on input
    if (contactForm) {
        contactForm.addEventListener('input', debounce(saveFormDraft, 1000));

        // Load draft on page load
        loadFormDraft();

        // Clear draft on successful submission
        contactForm.addEventListener('submit', function() {
            localStorage.removeItem('contactFormDraft');
        });
    }

    // Utility functions
    function showToast(message, type) {
        if (window.showToast) {
            window.showToast(message, type);
        }
    }

    function showLoading(element) {
        if (window.showLoading) {
            window.showLoading(element);
        }
    }

    function hideLoading(element) {
        if (window.hideLoading) {
            window.hideLoading(element);
        }
    }

    function openWhatsApp(message) {
        if (window.openWhatsApp) {
            window.openWhatsApp(message);
        }
    }

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
});
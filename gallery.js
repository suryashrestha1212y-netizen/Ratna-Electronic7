// Premium gallery functionality for Ratna Electronics

document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-pill');
    const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const prevButton = document.getElementById('lightbox-prev');
    const nextButton = document.getElementById('lightbox-next');
    const closeButton = document.getElementById('lightbox-close');
    let currentIndex = 0;

    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic', offset: 120 });
        }
    }

    function setActiveFilter(button) {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    }

    function filterGallery(filter) {
        galleryCards.forEach(card => {
            const categories = card.getAttribute('data-category').split(' ');
            const match = filter === 'all' || categories.includes(filter);
            card.style.display = match ? 'inline-block' : 'none';
        });
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    function openLightbox(index) {
        const card = galleryCards[index];
        if (!card) return;
        const imageSrc = card.dataset.image || card.querySelector('img')?.src;
        const title = card.dataset.title || 'Gallery Preview';
        const description = card.dataset.description || '';
        lightboxImage.src = imageSrc;
        lightboxTitle.textContent = title;
        lightboxDesc.textContent = description;
        currentIndex = index;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = 'auto';
    }

    function navigateLightbox(direction) {
        const visibleCards = galleryCards.filter(card => card.style.display !== 'none');
        if (!visibleCards.length) return;
        const visibleIndex = visibleCards.indexOf(galleryCards[currentIndex]);
        let nextIndex = visibleIndex;
        if (direction === 'next') {
            nextIndex = (visibleIndex + 1) % visibleCards.length;
        } else if (direction === 'prev') {
            nextIndex = (visibleIndex - 1 + visibleCards.length) % visibleCards.length;
        }
        const nextCard = visibleCards[nextIndex];
        if (nextCard) {
            openLightbox(galleryCards.indexOf(nextCard));
        }
    }

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            setActiveFilter(this);
            filterGallery(this.getAttribute('data-filter'));
        });
    });

    galleryCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            if (card.style.display === 'none') return;
            openLightbox(index);
        });
    });

    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
    prevButton.addEventListener('click', function(event) {
        event.stopPropagation();
        navigateLightbox('prev');
    });
    nextButton.addEventListener('click', function(event) {
        event.stopPropagation();
        navigateLightbox('next');
    });

    document.addEventListener('keydown', function(event) {
        if (!lightbox.classList.contains('open')) return;
        if (event.key === 'Escape') {
            closeLightbox();
        } else if (event.key === 'ArrowRight') {
            navigateLightbox('next');
        } else if (event.key === 'ArrowLeft') {
            navigateLightbox('prev');
        }
    });

    let touchStartX = 0;
    lightbox.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    });
    lightbox.addEventListener('touchend', function(event) {
        const touchEndX = event.changedTouches[0].screenX;
        if (touchEndX - touchStartX > 50) {
            navigateLightbox('prev');
        } else if (touchStartX - touchEndX > 50) {
            navigateLightbox('next');
        }
    });

    initAOS();
});

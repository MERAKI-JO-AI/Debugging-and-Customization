document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('cta-button');
    const themeToggle = document.createElement('button');
    themeToggle.classList.add('theme-toggle');
    themeToggle.innerHTML = '<span class="icon">&#9728;</span>'; // Sun icon
    document.body.appendChild(themeToggle);

    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const faqItems = document.querySelectorAll('.faq-item h3');
    const teamGrid = document.querySelector('.team-grid');

    // Custom Popup Functionality
    const customPopup = document.getElementById('custom-popup');
    const popupMessage = document.getElementById('popup-message');
    const popupCloseButton = document.getElementById('popup-close-button');
    const secondaryCtaButton = document.querySelector('.cta-section .btn.secondary');

    const showPopup = (message) => {
        popupMessage.textContent = message;
        customPopup.classList.add('active');
    };

    const hidePopup = () => {
        customPopup.classList.remove('active');
    };

    // Theme Toggle Functionality
    themeToggle.addEventListener('click', () => {
        document.body.dataset.theme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
        themeToggle.innerHTML = document.body.dataset.theme === 'dark' ? '<span class="icon">&#9789;</span>' : '<span class="icon">&#9728;</span>'; // Moon or Sun icon
    });

    // Set initial theme based on system preference or default to light
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.body.dataset.theme = 'dark';
        themeToggle.innerHTML = '<span class="icon">&#9789;</span>';
    } else {
        document.body.dataset.theme = 'light';
        themeToggle.innerHTML = '<span class="icon">&#9728;</span>';
    }

    // CTA Button Popup
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            showPopup('Thank you for your interest! Please check our courses.');
        });
    }

    if (secondaryCtaButton) {
        secondaryCtaButton.addEventListener('click', () => {
            showPopup('Start your coding journey today!');
        });
    }

    if (popupCloseButton) {
        popupCloseButton.addEventListener('click', hidePopup);
    }

    // Close popup if clicking outside the content
    if (customPopup) {
        customPopup.addEventListener('click', (e) => {
            if (e.target === customPopup) {
                hidePopup();
            }
        });
    }

    // Hamburger menu / Sidebar functionality
    if (hamburger && sidebar) {
        hamburger.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Close sidebar when a link is clicked
        sidebar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
            });
        });
    }

    // FAQ Accordion functionality
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
            const answer = item.nextElementSibling;
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
            } else {
                answer.style.display = 'block';
            }
        });
    });

    // Team Carousel functionality
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevButton = document.querySelector('.carousel-button.prev');
    const nextButton = document.querySelector('.carousel-button.next');
    const indicatorsContainer = document.querySelector('.carousel-indicators');

    if (carouselTrack && carouselItems.length > 0) {
        let currentIndex = 0;
        const itemCount = carouselItems.length;
        let autoplayInterval;

        // Create indicators
        for (let i = 0; i < itemCount; i++) {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            indicator.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
                stopAutoplay();
                startAutoplay();
            });
            indicatorsContainer.appendChild(indicator);
        }

        const indicators = document.querySelectorAll('.carousel-indicators .indicator');

        const updateCarousel = () => {
            carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
            indicators.forEach((indicator, index) => {
                if (index === currentIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        };

        const showNextItem = () => {
            currentIndex = (currentIndex + 1) % itemCount;
            updateCarousel();
        };

        const showPrevItem = () => {
            currentIndex = (currentIndex - 1 + itemCount) % itemCount;
            updateCarousel();
        };

        const startAutoplay = () => {
            autoplayInterval = setInterval(showNextItem, 3000); // Change item every 3 seconds
        };

        const stopAutoplay = () => {
            clearInterval(autoplayInterval);
        };

        prevButton.addEventListener('click', () => {
            stopAutoplay();
            showPrevItem();
            startAutoplay();
        });

        nextButton.addEventListener('click', () => {
            stopAutoplay();
            showNextItem();
            startAutoplay();
        });

        // Pause autoplay on hover
        carouselTrack.addEventListener('mouseenter', stopAutoplay);
        carouselTrack.addEventListener('mouseleave', startAutoplay);

        // Initial load
        updateCarousel();
        startAutoplay();

        // Optional: keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                stopAutoplay();
                showPrevItem();
                startAutoplay();
            } else if (e.key === 'ArrowRight') {
                stopAutoplay();
                showNextItem();
                startAutoplay();
            }
        });

        // Handle responsiveness on resize (optional, as min-width: 100% handles most)
        window.addEventListener('resize', updateCarousel);
    }});
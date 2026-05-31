document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // STICKY HEADER & SCROLL TO TOP
    // ==========================================
    const header = document.getElementById('main-header');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll To Top Button
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }

        // Active Nav Link Spy
        updateActiveNavLink();
    });

    // Scroll to Top action
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // MOBILE NAV MENU (HAMBURGER)
    // ==========================================
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');

        // Hamburger cross animation
        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close mobile menu on nav link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');

            const bars = hamburger.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        });
    });

    // Active link update based on scroll position
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        let currentSectionId = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // ==========================================
    // MENU CATEGORY FILTER
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuGrid = document.getElementById('menu-items-grid');
    const menuItems = document.querySelectorAll('.menu-item-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs
            tabBtns.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Fade out grid
            menuGrid.style.opacity = '0';

            setTimeout(() => {
                menuItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Fade in grid
                menuGrid.style.opacity = '1';
            }, 250);
        });
    });

    // ==========================================
    // BOOKING / ORDER MODAL DIALOG
    // ==========================================
    const modal = document.getElementById('booking-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const closeModalBtn = document.getElementById('modal-close-btn');
    const modalOverlay = modal.querySelector('.modal-overlay');
    const bookingForm = document.getElementById('restaurant-booking-form');
    const successScreen = document.getElementById('booking-success-screen');
    const selectedItemInfo = document.getElementById('selected-item-info');
    const selectedServiceInput = document.getElementById('selected-service-input');
    const successCloseBtn = document.getElementById('success-close-btn');

    // Set default date-time to now + 2 hours
    const dateTimeInput = document.getElementById('booking-date');
    if (dateTimeInput) {
        const now = new Date();
        now.setHours(now.getHours() + 2);
        // Format to yyyy-MM-ddThh:mm
        const formattedDate = now.toISOString().slice(0, 16);
        dateTimeInput.value = formattedDate;
    }

    // Open modal event
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();

            // Check context data
            const selectedItem = btn.getAttribute('data-item') || btn.getAttribute('data-plan');
            if (selectedItem) {
                selectedServiceInput.value = selectedItem;
                selectedItemInfo.style.display = 'block';

                // If it is a plan/combo, check delivery/booking default based on context
                const orderTypeInputs = document.querySelectorAll('input[name="order_type"]');
                if (btn.getAttribute('data-plan')) {
                    // For pricing plan, we can set default to 'delivery' or keep 'booking'
                }
            } else {
                selectedItemInfo.style.display = 'none';
                selectedServiceInput.value = '';
            }

            // Reset modal screens
            bookingForm.style.display = 'block';
            successScreen.style.display = 'none';

            // Show modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Lock body scroll
        });
    });

    // Close modal function
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Unlock body scroll
    };

    closeModalBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    successCloseBtn.addEventListener('click', closeModal);

    // Handle Esc key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

    // Booking form submit
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('btn-submit-booking');
        const originalText = submitBtn.innerHTML;

        // Show loading state
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Yuborilmoqda...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Hide form and show success screen
            bookingForm.style.display = 'none';
            successScreen.style.display = 'block';

            // Reset form fields
            bookingForm.reset();
        }, 1500);
    });

    // ==========================================
    // CONTACT & NEWSLETTER FORMS
    // ==========================================
    const contactForm = document.getElementById('restaurant-contact-form');
    const contactFormMsg = document.getElementById('contact-form-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('btn-submit-contact');
        const originalText = submitBtn.innerText;

        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Jo\'natilmoqda...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;

            contactFormMsg.className = 'form-message success';
            contactFormMsg.innerText = 'Xabaringiz muvaffaqiyatli jo\'natildi! Rahmat.';

            contactForm.reset();

            // Clear message after 5 seconds
            setTimeout(() => {
                contactFormMsg.innerText = '';
            }, 5000);
        }, 1200);
    });

    // Newsletter subscription
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMsg = document.getElementById('newsletter-msg');

    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailInput = document.getElementById('newsletter-email');
        const submitBtn = newsletterForm.querySelector('button');

        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
            submitBtn.disabled = false;

            newsletterMsg.style.color = '#00ff66';
            newsletterMsg.innerText = 'Muvaffaqiyatli obuna bo\'lindi!';

            emailInput.value = '';

            setTimeout(() => {
                newsletterMsg.innerText = '';
            }, 4000);
        }, 1000);
    });

    // ==========================================
    // SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                animationObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Add classes for styling elements that will reveal on scroll
    const itemsToReveal = [
        ...document.querySelectorAll('.service-card'),
        ...document.querySelectorAll('.menu-item-card'),
        ...document.querySelectorAll('.price-card'),
        ...document.querySelectorAll('.testimonial-card'),
        ...document.querySelectorAll('.section-header'),
        document.querySelector('.hero-content'),
        document.querySelector('.hero-image-wrapper'),
        document.querySelector('.contact-info-form'),
        document.querySelector('.contact-map')
    ];

    // CSS styling rules for Reveal animations
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .reveal-element {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-element-left {
            opacity: 0;
            transform: translateX(-40px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-element-right {
            opacity: 0;
            transform: translateX(40px);
            transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-active {
            opacity: 1 !important;
            transform: translate(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);

    // Apply the classes and observe elements
    if (itemsToReveal.length > 0) {
        itemsToReveal.forEach((item, index) => {
            if (!item) return;

            // Add specific animation style based on element type
            if (item.classList.contains('hero-content') || item.classList.contains('contact-info-form')) {
                item.classList.add('reveal-element-left');
            } else if (item.classList.contains('hero-image-wrapper') || item.classList.contains('contact-map')) {
                item.classList.add('reveal-element-right');
            } else {
                item.classList.add('reveal-element');
            }

            // Delay item load for grid structures
            if (item.classList.contains('service-card') || item.classList.contains('menu-item-card') || item.classList.contains('price-card')) {
                const delay = (index % 4) * 100; // staggered delay
                item.style.transitionDelay = `${delay}ms`;
            }

            animationObserver.observe(item);
        });
    }

});

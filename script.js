/**
 * Prabhat Singh - Personal Portfolio JavaScript
 * Premium Interactive Features:
 * 1. Theme Switcher (Dark/Light persistent toggle)
 * 2. Dynamic Typewriter Effect for Hero subtitles
 * 3. Smooth Projects Filter with CSS animations
 * 4. Intersection Observer based Scroll Reveal
 * 5. Mobile Navigation Menu Drawer & Toggle
 * 6. AJAX Contact Form Submission with Success Overlay via FormSubmit
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. MOBILE NAVIGATION DRAWER
    // -------------------------------------------------------------
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = document.querySelector('.menu-icon');
    const closeIcon = document.querySelector('.close-icon');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            
            // Toggle icons
            if (isOpen) {
                menuIcon.style.display = 'none';
                closeIcon.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            } else {
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
                document.body.style.overflow = '';
            }
        });

        // Close mobile menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
                document.body.style.overflow = '';
            });
        });
    }

    // -------------------------------------------------------------
    // 2. THEME SWITCHER (Dark / Light)
    // -------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.theme-sun');
    const moonIcon = document.querySelector('.theme-moon');

    // Retrieve saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';

    const setTheme = (theme) => {
        if (theme === 'light') {
            document.body.setAttribute('data-theme', 'light');
            if (sunIcon) sunIcon.style.display = 'none';
            if (moonIcon) moonIcon.style.display = 'block';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.removeAttribute('data-theme');
            if (sunIcon) sunIcon.style.display = 'block';
            if (moonIcon) moonIcon.style.display = 'none';
            localStorage.setItem('theme', 'dark');
        }
    };

    // Apply initial theme
    setTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            setTheme(currentTheme);
        });
    }

    // -------------------------------------------------------------
    // 3. TYPEWRITER EFFECT
    // -------------------------------------------------------------
    const typewriterEl = document.getElementById('typewriter');
    const words = [
        "Engineering Professional",
        "AI Workflow Automator",
        "Quality Control Specialist"
    ];
    
    if (typewriterEl && words.length > 0) {
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        const typeEffect = () => {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Delete one character
                typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 40; // faster deletion
            } else {
                // Type one character
                typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 80; // normal typing
            }

            // Word completed
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 2000; // pause at end of word
            } 
            // Word deleted completely
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 400; // pause before typing next word
            }

            setTimeout(typeEffect, typeSpeed);
        };

        // Start typewriter with small initial delay
        setTimeout(typeEffect, 800);
    }

    // -------------------------------------------------------------
    // 4. PROJECTS FILTER
    // -------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length > 0 && projectCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Switch active button state
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        // Make sure it is displayed first before animating in
                        card.style.display = 'flex';
                        card.classList.remove('fade-out');
                        card.classList.add('fade-in');
                    } else {
                        // Animating out
                        card.classList.remove('fade-in');
                        card.classList.add('fade-out');
                        
                        // Set display to none after the fade-out animation completes
                        setTimeout(() => {
                            if (card.classList.contains('fade-out')) {
                                card.style.display = 'none';
                            }
                        }, 250); // Matches .fade-out CSS animation duration (0.25s)
                    }
                });
            });
        });
    }

    // -------------------------------------------------------------
    // 5. SCROLL REVEAL (Intersection Observer)
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if (revealElements.length > 0) {
        const revealOptions = {
            threshold: 0.1, // Trigger when 10% of element is visible
            rootMargin: '0px 0px -50px 0px' // Offset to trigger slightly before coming into view
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Stop observing after it reveals once
                }
            });
        }, revealOptions);

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }

    // -------------------------------------------------------------
    // 6. CONTACT FORM AJAX & SUCCESS OVERLAY
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('form-success');
    const successClose = document.getElementById('success-close');
    const submitBtn = contactForm ? contactForm.querySelector('.form-submit-btn') : null;
    const submitBtnSpan = submitBtn ? submitBtn.querySelector('span') : null;

    if (contactForm && successOverlay && submitBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard form submission

            // Disable submit button and show loading state
            submitBtn.disabled = true;
            const originalText = submitBtnSpan ? submitBtnSpan.textContent : 'Send Message';
            if (submitBtnSpan) submitBtnSpan.textContent = 'Sending...';

            const formData = new FormData(contactForm);
            const jsonObject = Object.fromEntries(formData.entries());

            fetch(contactForm.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(jsonObject)
            })
            .then(response => {
                if (response.ok) {
                    // Show success screen
                    successOverlay.classList.add('active');
                    contactForm.reset(); // Reset form fields
                } else {
                    throw new Error('Failed to send message.');
                }
            })
            .catch(error => {
                console.error('Submission error:', error);
                alert('Oops! There was a problem submitting your message. Please try emailing me directly at me.Prabhat2017@gmail.com');
            })
            .finally(() => {
                // Restore button state
                submitBtn.disabled = false;
                if (submitBtnSpan) submitBtnSpan.textContent = originalText;
            });
        });

        // Close success overlay
        if (successClose) {
            successClose.addEventListener('click', () => {
                successOverlay.classList.remove('active');
            });
        }
    }
});

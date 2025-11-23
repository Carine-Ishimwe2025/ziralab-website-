// Main JavaScript file for ZIRA Lab™️ website
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeDarkMode();
    initializeNavigation();
    initializeAnimations();
    initializeForms();
    initializeCarousels();
    initializeShowcases();
    initializeTeamCards();
    initializeScrollEffects();
    initializeMobileMenu();
    initializeLoadingStates();
    initializeAccessibility();
});

// ===== DARK MODE TOGGLE ===== //
function initializeDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (!darkModeToggle) {
        // Create dark mode toggle if it doesn't exist
        createDarkModeToggle();
        return;
    }
    
    // Check for saved dark mode preference or default to light mode
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon(true);
    }
    
    darkModeToggle.addEventListener('click', function() {
        const isDark = document.body.classList.toggle('dark-mode');
        
        // Update icon with animation
        updateDarkModeIcon(isDark);
        
        // Save preference
        localStorage.setItem('darkMode', isDark);
        
        // Animate the transition
        document.body.style.transition = 'all 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
        
        // Announce to screen readers
        announceToScreenReader(isDark ? 'Dark mode enabled' : 'Light mode enabled');
    });
}

function createDarkModeToggle() {
    const navbar = document.querySelector('.nav-container');
    if (!navbar) return;
    
    const darkModeToggle = document.createElement('button');
    darkModeToggle.id = 'darkModeToggle';
    darkModeToggle.className = 'dark-mode-toggle';
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    darkModeToggle.setAttribute('aria-label', 'Toggle dark mode');
    
    navbar.appendChild(darkModeToggle);
    
    // Re-initialize with the new button
    initializeDarkMode();
}

function updateDarkModeIcon(isDark) {
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (!darkModeToggle) return;
    
    // Add rotation animation
    darkModeToggle.style.transform = 'rotate(180deg)';
    
    setTimeout(() => {
        darkModeToggle.innerHTML = isDark ? 
            '<i class="fas fa-sun"></i>' : 
            '<i class="fas fa-moon"></i>';
        darkModeToggle.style.transform = 'rotate(0deg)';
    }, 150);
}

// ===== NAVIGATION ===== //
function initializeNavigation() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Navbar scroll effect
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    if (navbar) {
        window.addEventListener('scroll', throttle(function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                navbar.style.transform = 'translateY(0)';
            }
            
            // Add background blur when scrolled
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            lastScrollTop = scrollTop;
        }, 100));
    }
}

// ===== ANIMATIONS ===== //
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add staggered animation for grid items
                if (entry.target.parentElement && entry.target.parentElement.classList.contains('stagger-animation')) {
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements with animation classes
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
    
    // Hero text animation - Animated Text Fade
    initializeHeroAnimations();
}

function initializeHeroAnimations() {
    const heroText = document.querySelector('.fade-text');
    const banner = document.querySelector('.banner');
    const missionStatement = document.querySelector('.mission-statement');
    const quickLinks = document.querySelector('.quick-links');
    
    // Animated text fade for hero elements
    if (heroText) {
        setTimeout(() => {
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateY(0)';
        }, 500);
    }
    
    if (banner) {
        setTimeout(() => {
            banner.style.opacity = '1';
            banner.style.transform = 'translateY(0)';
        }, 1000);
    }
    
    if (missionStatement) {
        setTimeout(() => {
            missionStatement.style.opacity = '1';
            missionStatement.style.transform = 'translateY(0)';
        }, 1500);
    }
    
    if (quickLinks) {
        setTimeout(() => {
            quickLinks.style.opacity = '1';
            quickLinks.style.transform = 'translateY(0)';
            
            // Animate individual quick links
            const links = quickLinks.querySelectorAll('.quick-link');
            links.forEach((link, index) => {
                setTimeout(() => {
                    link.style.opacity = '1';
                    link.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }, 2000);
    }
}

// ===== FORM VALIDATIONS ===== //
function initializeForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Career application form
    const careerForm = document.getElementById('careerForm');
    if (careerForm) {
        careerForm.addEventListener('submit', handleCareerFormSubmit);
    }
    
    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    // Real-time validation
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateContactForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        announceToScreenReader('Message sent successfully');
    }, 2000);
}

function handleCareerFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate career form
    if (!validateCareerForm(data)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Application submitted successfully! We\'ll review it and get back to you.', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        announceToScreenReader('Application submitted successfully');
    }, 2500);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('input[type="email"]').value;
    
    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        return;
    }
    
    const submitBtn = form.querySelector('button');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Successfully subscribed to our newsletter!', 'success');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

function validateContactForm(data) {
    let isValid = true;
    
    // Clear previous errors
    clearAllErrors();
    
    // Validate name
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!data.email || !validateEmail(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate subject
    if (!data.subject) {
        showFieldError('subject', 'Please select a subject');
        isValid = false;
    }
    
    // Validate message
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function validateCareerForm(data) {
    let isValid = true;
    
    clearAllErrors();
    
    // Validate name
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!data.email || !validateEmail(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate position
    if (!data.position) {
        showFieldError('position', 'Please select a position');
        isValid = false;
    }
    
    // Validate cover letter
    if (!data.coverLetter || data.coverLetter.trim().length < 50) {
        showFieldError('coverLetter', 'Cover letter must be at least 50 characters');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    switch (fieldName) {
        case 'name':
            if (value.length < 2) {
                showFieldError(fieldName, 'Name must be at least 2 characters');
                return false;
            }
            break;
        case 'email':
            if (!validateEmail(value)) {
                showFieldError(fieldName, 'Please enter a valid email address');
                return false;
            }
            break;
        case 'message':
        case 'coverLetter':
            const minLength = fieldName === 'coverLetter' ? 50 : 10;
            if (value.length < minLength) {
                showFieldError(fieldName, `${fieldName === 'coverLetter' ? 'Cover letter' : 'Message'} must be at least ${minLength} characters`);
                return false;
            }
            break;
    }
    
    clearFieldError(field);
    return true;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}Error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    const field = document.querySelector(`[name="${fieldName}"]`);
    if (field) {
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${fieldName}Error`);
    }
}

function clearFieldError(field) {
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    if (errorElement) {
        errorElement.classList.remove('show');
        errorElement.textContent = '';
    }
    
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
}

function clearAllErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    document.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
    });
}

// ===== ROTATING PROJECT SHOWCASE ===== //
function initializeShowcases() {
    const showcaseContainer = document.querySelector('.showcase-grid');
    
    if (showcaseContainer) {
        // Add rotating animation to showcase cards
        const showcaseCards = showcaseContainer.querySelectorAll('.showcase-card');
        
        showcaseCards.forEach((card, index) => {
            // Add hover effects
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.zIndex = '10';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.zIndex = '1';
            });
            
            // Add click animation
            card.addEventListener('click', function() {
                this.style.transform = 'translateY(-5px) scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'translateY(-10px) scale(1.02)';
                }, 150);
            });
            
            // Staggered entrance animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 200);
        });
        
        // Auto-rotate showcase items
        initializeShowcaseRotation(showcaseCards);
    }
    
    // Filter functionality for showcases
    const filterButtons = document.querySelectorAll('.filter-btn');
    const showcaseItems = document.querySelectorAll('.showcase-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items with animation
            showcaseItems.forEach((item, index) => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    setTimeout(() => {
                        item.style.display = 'block';
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, index * 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

function initializeShowcaseRotation(cards) {
    if (cards.length === 0) return;
    
    let currentIndex = 0;
    const rotationInterval = 5000; // 5 seconds
    
    function highlightCard(index) {
        cards.forEach((card, i) => {
            if (i === index) {
                card.classList.add('highlighted');
                card.style.transform = 'translateY(-15px) scale(1.05)';
                card.style.boxShadow = '0 20px 40px rgba(0, 123, 255, 0.3)';
            } else {
                card.classList.remove('highlighted');
                card.style.transform = 'translateY(0) scale(1)';
                card.style.boxShadow = '';
            }
        });
    }
    
    function rotateShowcase() {
        highlightCard(currentIndex);
        currentIndex = (currentIndex + 1) % cards.length;
    }
    
    // Start rotation
    const rotationTimer = setInterval(rotateShowcase, rotationInterval);
    
    // Pause rotation on hover
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            clearInterval(rotationTimer);
        });
        
        card.addEventListener('mouseleave', () => {
            setTimeout(() => {
                setInterval(rotateShowcase, rotationInterval);
            }, 1000);
        });
    });
}

// ===== INTERACTIVE TEAM MEMBER CARDS ===== //
function initializeTeamCards() {
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach(card => {
        // Create team details if they don't exist
        let teamDetails = card.querySelector('.team-details');
        if (!teamDetails) {
            teamDetails = document.createElement('div');
            teamDetails.className = 'team-details';
            teamDetails.innerHTML = `
                <p>Passionate about ethical AI and cybersecurity innovation in Africa.</p>
                <div class="team-skills">
                    <span class="skill-tag">AI Research</span>
                    <span class="skill-tag">Cybersecurity</span>
                    <span class="skill-tag">Innovation</span>
                </div>
                <a href="#" class="linkedin-link" aria-label="LinkedIn Profile">
                    <i class="fab fa-linkedin"></i>
                </a>
            `;
            card.appendChild(teamDetails);
        }
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 123, 255, 0.2)';
            
            // Show team details with animation
            const details = this.querySelector('.team-details');
            if (details) {
                details.style.opacity = '1';
                details.style.transform = 'translateY(0)';
            }
            
            // Animate team photo
            const photo = this.querySelector('.team-photo');
            if (photo) {
                photo.style.transform = 'scale(1.1)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
            
            // Hide team details
            const details = this.querySelector('.team-details');
            if (details) {
                details.style.opacity = '0';
                details.style.transform = 'translateY(20px)';
            }
            
            // Reset team photo
            const photo = this.querySelector('.team-photo');
            if (photo) {
                photo.style.transform = 'scale(1)';
            }
        });
        
        // Click to flip card
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
            
            // Announce to screen readers
            const name = this.querySelector('h3').textContent;
            announceToScreenReader(`${name} card ${this.classList.contains('flipped') ? 'expanded' : 'collapsed'}`);
        });
        
        // Social links functionality
        const socialLinks = card.querySelectorAll('.social-link, .linkedin-link');
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent card flip
                
                // Add click animation
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = 'scale(1.1)';
                }, 100);
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            });
        });
    });
}

// ===== LOGOS CAROUSEL AUTO-SCROLL ===== //
function initializeCarousels() {
    // Partners logos carousel
    const partnersCarousel = document.querySelector('.partners-carousel');
    if (partnersCarousel) {
        initializePartnersCarousel(partnersCarousel);
    }
    
    // General carousel functionality
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        initializeGeneralCarousel(carousel);
    });
}

function initializePartnersCarousel(carousel) {
    const track = carousel.querySelector('.carousel-track');
    
    if (!track) {
        // Create carousel track if it doesn't exist
        const logos = carousel.querySelectorAll('.partner-logo');
        if (logos.length > 0) {
            const newTrack = document.createElement('div');
            newTrack.className = 'carousel-track';
            
            // Clone logos for infinite scroll
            logos.forEach(logo => {
                newTrack.appendChild(logo.cloneNode(true));
            });
            
            // Add second set for seamless loop
            logos.forEach(logo => {
                newTrack.appendChild(logo.cloneNode(true));
            });
            
            carousel.innerHTML = '';
            carousel.appendChild(newTrack);
        }
    }
    
    const trackElement = carousel.querySelector('.carousel-track');
    if (!trackElement) return;
    
    // Auto-scroll functionality
    let scrollPosition = 0;
    const scrollSpeed = 1; // pixels per frame
    const logos = trackElement.querySelectorAll('.partner-logo');
    
    function autoScroll() {
        scrollPosition += scrollSpeed;
        
        // Reset position when half the content has scrolled
        if (scrollPosition >= trackElement.scrollWidth / 2) {
            scrollPosition = 0;
        }
        
        trackElement.style.transform = `translateX(-${scrollPosition}px)`;
        requestAnimationFrame(autoScroll);
    }
    
    // Start auto-scroll
    autoScroll();
    
    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        trackElement.style.animationPlayState = 'paused';
    });
    
    carousel.addEventListener('mouseleave', () => {
        trackElement.style.animationPlayState = 'running';
    });
    
    // Add hover effects to individual logos
    logos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.zIndex = '10';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
}

function initializeGeneralCarousel(carousel) {
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const indicators = carousel.querySelectorAll('.carousel-indicator');
    
    if (!track || slides.length === 0) return;
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Auto-play functionality
    let autoPlayInterval;
    const autoPlayDelay = 5000;
    
    function updateCarousel() {
        const slideWidth = slides[0].offsetWidth;
        track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
        
        // Update button states
        if (prevBtn) prevBtn.disabled = currentSlide === 0;
        if (nextBtn) nextBtn.disabled = currentSlide === totalSlides - 1;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });
    
    // Pause auto-play on hover
    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    
    // Touch/swipe support
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoPlay();
    });
    
    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
    });
    
    track.addEventListener('touchend', () => {
        if (!isDragging) return;
        
        const diffX = startX - currentX;
        const threshold = 50;
        
        if (Math.abs(diffX) > threshold) {
            if (diffX > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        
        isDragging = false;
        startAutoPlay();
    });
    
    // Keyboard navigation
    carousel.addEventListener('keydown', (e) => {
        switch (e.key) {
            case 'ArrowLeft':
                prevSlide();
                break;
            case 'ArrowRight':
                nextSlide();
                break;
        }
    });
    
    // Initialize
    updateCarousel();
    startAutoPlay();
    
    // Handle window resize
    window.addEventListener('resize', debounce(updateCarousel, 250));
}

// ===== SCROLL EFFECTS ===== //
function initializeScrollEffects() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', throttle(function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            const circuitBg = hero.querySelector('::before');
            if (circuitBg) {
                hero.style.backgroundPosition = `0 ${rate}px`;
            }
        }, 16));
    }
    
    // Progress bar for reading progress
    createReadingProgressBar();
    
    // Back to top button
    createBackToTopButton();
}

function createReadingProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    const progressBarFill = progressBar.querySelector('.reading-progress-bar');
    
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
        
        progressBarFill.style.width = `${scrollPercent}%`;
    }, 16));
}

function createBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);
    
    window.addEventListener('scroll', throttle(function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }, 100));
    
    backToTopBtn.addEventListener('```js:js/main.js
// ... existing code ...

    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Add click animation
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        announceToScreenReader('Scrolled to top of page');
    });
}

// ===== MOBILE MENU ===== //
function initializeMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) {
        createMobileMenu();
        return;
    }
    
    hamburger.addEventListener('click', function() {
        const isOpen = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
        
        // Update ARIA attributes
        hamburger.setAttribute('aria-expanded', isOpen);
        navMenu.setAttribute('aria-hidden', !isOpen);
        
        // Announce to screen readers
        announceToScreenReader(isOpen ? 'Menu opened' : 'Menu closed');
    });
    
    // Close menu when clicking on nav links
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
        }
    });
    
    // Handle escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
            hamburger.setAttribute('aria-expanded', 'false');
            navMenu.setAttribute('aria-hidden', 'true');
            hamburger.focus();
        }
    });
}

function createMobileMenu() {
    const navbar = document.querySelector('.nav-container');
    if (!navbar) return;
    
    // Create hamburger menu if it doesn't exist
    let hamburger = navbar.querySelector('.hamburger');
    if (!hamburger) {
        hamburger = document.createElement('div');
        hamburger.className = 'hamburger';
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('aria-label', 'Toggle navigation menu');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        navbar.appendChild(hamburger);
    }
    
    // Ensure nav menu has proper attributes
    const navMenu = navbar.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.setAttribute('aria-hidden', 'true');
    }
    
    // Re-initialize with created elements
    initializeMobileMenu();
}

// ===== LOADING STATES ===== //
function initializeLoadingStates() {
    // Page loading animation
    window.addEventListener('load', function() {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
        
        // Trigger entrance animations
        document.body.classList.add('loaded');
    });
    
    // Image lazy loading
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Button loading states
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('loading')) return;
            
            // Add loading state for buttons with data-loading attribute
            if (this.hasAttribute('data-loading')) {
                const originalText = this.innerHTML;
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                this.disabled = true;
                
                // Remove loading state after specified time or default 2 seconds
                const loadingTime = parseInt(this.getAttribute('data-loading')) || 2000;
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.innerHTML = originalText;
                    this.disabled = false;
                }, loadingTime);
            }
        });
    });
}

// ===== ACCESSIBILITY FEATURES ===== //
function initializeAccessibility() {
    // Skip to main content link
    createSkipLink();
    
    // Focus management
    initializeFocusManagement();
    
    // Keyboard navigation
    initializeKeyboardNavigation();
    
    // Screen reader announcements
    createAriaLiveRegion();
    
    // High contrast mode detection
    detectHighContrastMode();
    
    // Reduced motion preference
    respectReducedMotion();
}

function createSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.addEventListener('click', function(e) {
        e.preventDefault();
        const mainContent = document.getElementById('main-content') || document.querySelector('main');
        if (mainContent) {
            mainContent.focus();
            mainContent.scrollIntoView();
        }
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

function initializeFocusManagement() {
    // Focus trap for modals
    document.querySelectorAll('.modal').forEach(modal => {
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length > 0) {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];
            
            modal.addEventListener('keydown', function(e) {
                if (e.key === 'Tab') {
                    if (e.shiftKey) {
                        if (document.activeElement === firstElement) {
                            e.preventDefault();
                            lastElement.focus();
                        }
                    } else {
                        if (document.activeElement === lastElement) {
                            e.preventDefault();
                            firstElement.focus();
                        }
                    }
                }
            });
        }
    });
    
    // Focus indicators
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

function initializeKeyboardNavigation() {
    // Card keyboard navigation
    document.querySelectorAll('.card, .team-card, .showcase-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Dropdown keyboard navigation
    document.querySelectorAll('.dropdown').forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        const menu = dropdown.querySelector('.dropdown-menu');
        const items = menu ? menu.querySelectorAll('.dropdown-item') : [];
        
        if (trigger && menu) {
            trigger.addEventListener('keydown', function(e) {
                switch (e.key) {
                    case 'Enter':
                    case ' ':
                    case 'ArrowDown':
                        e.preventDefault();
                        menu.classList.add('show');
                        if (items.length > 0) items[0].focus();
                        break;
                    case 'Escape':
                        menu.classList.remove('show');
                        trigger.focus();
                        break;
                }
            });
            
            items.forEach((item, index) => {
                item.addEventListener('keydown', function(e) {
                    switch (e.key) {
                        case 'ArrowDown':
                            e.preventDefault();
                            const nextIndex = (index + 1) % items.length;
                            items[nextIndex].focus();
                            break;
                        case 'ArrowUp':
                            e.preventDefault();
                            const prevIndex = (index - 1 + items.length) % items.length;
                            items[prevIndex].focus();
                            break;
                        case 'Escape':
                            menu.classList.remove('show');
                            trigger.focus();
                            break;
                        case 'Tab':
                            menu.classList.remove('show');
                            break;
                    }
                });
            });
        }
    });
}

function createAriaLiveRegion() {
    const liveRegion = document.createElement('div');
    liveRegion.id = 'aria-live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
}

function announceToScreenReader(message) {
    const liveRegion = document.getElementById('aria-live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
        
        // Clear after announcement
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

function detectHighContrastMode() {
    // Check for high contrast mode
    const testElement = document.createElement('div');
    testElement.style.border = '1px solid';
    testElement.style.borderColor = 'red green';
    document.body.appendChild(testElement);
    
    const computedStyle = window.getComputedStyle(testElement);
    const isHighContrast = computedStyle.borderTopColor === computedStyle.borderRightColor;
    
    document.body.removeChild(testElement);
    
    if (isHighContrast) {
        document.body.classList.add('high-contrast');
    }
}

function respectReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    function handleReducedMotion(e) {
        if (e.matches) {
            document.body.classList.add('reduced-motion');
            
            // Disable animations
            document.querySelectorAll('*').forEach(el => {
                el.style.animationDuration = '0.01ms';
                el.style.animationIterationCount = '1';
                el.style.transitionDuration = '0.01ms';
            });
        } else {
            document.body.classList.remove('reduced-motion');
        }
    }
    
    prefersReducedMotion.addListener(handleReducedMotion);
    handleReducedMotion(prefersReducedMotion);
}

// ===== NOTIFICATION SYSTEM ===== //
function showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Close notification">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to notification container or create one
    let container = document.querySelector('.notification-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, duration);
    
    // Manual close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });
    
    // Announce to screen readers
    announceToScreenReader(`${type}: ${message}`);
    
    return notification;
}

function removeNotification(notification) {
    notification.classList.add('removing');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

// ===== UTILITY FUNCTIONS ===== //
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// ===== PERFORMANCE OPTIMIZATION ===== //
function optimizePerformance() {
    // Preload critical resources
    const criticalResources = [
        '/css/styles.css',
        '/js/main.js'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = resource.endsWith('.css') ? 'style' : 'script';
        document.head.appendChild(link);
    });
    
    // Lazy load non-critical resources
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Load background images
                if (element.dataset.bg) {
                    element.style.backgroundImage = `url(${element.dataset.bg})`;
                    element.classList.add('bg-loaded');
                }
                
                // Load iframe content
                if (element.tagName === 'IFRAME' && element.dataset.src) {
                    element.src = element.dataset.src;
                }
                
                observer.unobserve(element);
            }
        });
    });
    
    // Observe elements with lazy loading
    document.querySelectorAll('[data-bg], iframe[data-src]').forEach(el => {
        observer.observe(el);
    });
}

// ===== ERROR HANDLING ===== //
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    // Show user-friendly error message for critical errors
    if (e.error && e.error.message) {
        showNotification('Something went wrong. Please refresh the page.', 'error');
    }
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    
    // Handle promise rejections gracefully
    e.preventDefault();
    showNotification('Network error. Please check your connection.', 'warning');
});

// ===== ANALYTICS AND TRACKING ===== //
function initializeAnalytics() {
    // Track page views
    trackPageView();
    
    // Track user interactions
    trackUserInteractions();
    
    // Track performance metrics
    trackPerformanceMetrics();
}

function trackPageView() {
    // Implement your analytics tracking here
    console.log('Page view tracked:', window.location.pathname);
}

function trackUserInteractions() {
    // Track button clicks
    document.querySelectorAll('.btn, .card, .team-card').forEach(element => {
        element.addEventListener('click', function() {
            const elementType = this.className.split(' ')[0];
            const elementText = this.textContent.trim().substring(0, 50);
            console.log('User interaction:', elementType, elementText);
        });
    });
    
    // Track form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function() {
            const formId = this.id || 'unknown-form';
            console.log('Form submission:', formId);
        });
    });
}

function trackPerformanceMetrics() {
    // Track page load time
    window.addEventListener('load', function() {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page load time:', loadTime + 'ms');
    });
    
    // Track Core Web Vitals
    if ('web-vital' in window) {
        // Implement Core Web Vitals tracking
        console.log('Core Web Vitals tracking initialized');
    }
}

// ===== INITIALIZATION ===== //
// Initialize performance optimizations early
optimizePerformance();

// Initialize analytics
initializeAnalytics();

// Export functions for external use
window.ZiraLab = {
    showNotification,
    announceToScreenReader,
    validateEmail,
    throttle,
    debounce
};

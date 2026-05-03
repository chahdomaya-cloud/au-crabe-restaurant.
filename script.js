// ============================================
// AU CRABE - MAIN JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeMenuToggle();
    initializeHeaderScroll();
    initializeMenuTabs();
    initializeScrollAnimations();
    initializeScrollLinks();
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
function initializeMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    
    if (!menuToggle) return;
    
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMobile.style.display = navMobile.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Close menu when clicking on a link
    const mobileLinks = navMobile.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMobile.style.display = 'none';
        });
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initializeHeaderScroll() {
    const header = document.getElementById('header');
    let lastScrollTop = 0;
    
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ============================================
// MENU TABS FUNCTIONALITY
// ============================================
function initializeMenuTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length === 0) return;
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const activeContent = document.querySelector(`.tab-content[data-tab="${tabName}"]`);
            if (activeContent) {
                activeContent.classList.add('active');
            }
        });
    });
    
    // Set first tab as active by default
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
        const firstTabName = tabButtons[0].getAttribute('data-tab');
        const firstContent = document.querySelector(`.tab-content[data-tab="${firstTabName}"]`);
        if (firstContent) {
            firstContent.classList.add('active');
        }
    }
}

// ============================================
// SCROLL ANIMATIONS (FADE-IN)
// ============================================
function initializeScrollAnimations() {
    const animateElements = document.querySelectorAll(
        '.about-text, .about-images, .menu-item, .gallery-item, .testimonial-card'
    );
    
    if (animateElements.length === 0) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(element);
    });
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
function initializeScrollLinks() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Close mobile menu if open
                const menuToggle = document.getElementById('menuToggle');
                const navMobile = document.getElementById('navMobile');
                if (menuToggle && navMobile) {
                    menuToggle.classList.remove('active');
                    navMobile.style.display = 'none';
                }
                
                // Scroll to target
                const headerHeight = document.getElementById('header') ? document.getElementById('header').offsetHeight : 80;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// RESERVE BUTTON FUNCTIONALITY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const reserveBtn = document.querySelector('.reserve-btn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', function() {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
});

// ============================================
// FORM SUBMISSION HANDLER
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show confirmation message
            const formInputs = form.querySelectorAll('input');
            const phone = formInputs[2]?.value;
            
            if (phone) {
                // Create a simple WhatsApp or call link
                alert('Merci pour votre demande ! Nous vous recontacterons dans les meilleurs délais.\n\nPour une réservation immédiate, appelez : +212 6 30 66 65 63');
                form.reset();
            }
        });
    }
});

// ============================================
// GALLERY LIGHTBOX (Optional Enhancement)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                // Could implement a lightbox here
                console.log('Gallery item clicked:', img.src);
            }
        });
    });
});

// ============================================
// PRELOAD IMAGES
// ============================================
function preloadImages() {
    const images = document.querySelectorAll('img[src], img[data-src]');
    images.forEach(img => {
        const src = img.src || img.dataset.src;
        if (src) {
            const preload = new Image();
            preload.src = src;
        }
    });
}

window.addEventListener('load', preloadImages);

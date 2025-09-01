// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', function() {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a nav link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Support Counter
const supportButton = document.getElementById('supportButton');
const supportCounter = document.getElementById('supportCounter');

let count = parseInt(localStorage.getItem('supportCount')) || 1244;
supportCounter.textContent = count;

supportButton.addEventListener('click', () => {
    count++;
    supportCounter.textContent = count;
    localStorage.setItem('supportCount', count);
    
    // Animation effect
    supportCounter.classList.add('animate');
    setTimeout(() => {
        supportCounter.classList.remove('animate');
    }, 1000);
    
    // Change button text temporarily
    const originalText = supportButton.textContent;
    supportButton.textContent = "Terima Kasih!";
    supportButton.disabled = true;
    
    setTimeout(() => {
        supportButton.textContent = originalText;
        supportButton.disabled = false;
    }, 2000);
});

// Quote rotation
const quotes = document.querySelectorAll('.quote');
let currentQuote = 0;

function rotateQuotes() {
    quotes.forEach(quote => quote.classList.remove('active'));
    quotes[currentQuote].classList.add('active');
    
    currentQuote = (currentQuote + 1) % quotes.length;
}

// Start quote rotation
setInterval(rotateQuotes, 5000);

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.misi-card, .solusi-item, .komitmen-card');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize elements for animation
document.querySelectorAll('.misi-card, .solusi-item, .komitmen-card').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Listen for scroll events
window.addEventListener('scroll', animateOnScroll);
// Trigger once on load
window.addEventListener('load', animateOnScroll);

// CTA button effect
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    window.scrollTo({
        top: document.getElementById('komitmen').offsetTop - 80,
        behavior: 'smooth'
    });
});

// Interactive floating cards
const floatingCards = document.querySelectorAll('.floating-card');
floatingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.1) translateY(-10px)';
        card.style.zIndex = 20;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.zIndex = 10;
    });
});

// Initialize with first animation
setTimeout(() => {
    animateOnScroll();
}, 100);
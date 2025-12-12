// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navbarLinks = document.getElementById('navbarLinks');

mobileMenuToggle.addEventListener('click', () => {
  navbarLinks.classList.toggle('active');
  const icon = mobileMenuToggle.querySelector('i');
  
  if (navbarLinks.classList.contains('active')) {
    icon.classList.remove('ri-menu-line');
    icon.classList.add('ri-close-line');
  } else {
    icon.classList.remove('ri-close-line');
    icon.classList.add('ri-menu-line');
  }
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.navbar-links a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbarLinks.classList.remove('active');
    const icon = mobileMenuToggle.querySelector('i');
    icon.classList.remove('ri-close-line');
    icon.classList.add('ri-menu-line');
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  
  if (window.scrollY > 100) {
    navbar.style.backgroundColor = 'rgba(12, 18, 26, 0.95)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.backgroundColor = 'transparent';
    navbar.style.backdropFilter = 'none';
  }
});

// Add animation to elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-item, .hero-buttons .btn').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroOverlay = document.querySelector('.hero-overlay-image');
  
  if (heroOverlay && scrolled < 1000) {
    heroOverlay.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Add sparkle animation to stars overlay
const starsOverlay = document.querySelector('.hero-overlay-stars');
if (starsOverlay) {
  setInterval(() => {
    starsOverlay.style.opacity = Math.random() * 0.3 + 0.5;
  }, 2000);
}

console.log('Noel Magic - Website carregado com sucesso! 🎄✨');

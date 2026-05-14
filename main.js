// Elite Motors - Main JavaScript

// ========================================
// DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initMobileMenu();
  initFeaturedCars();
  initCounterAnimation();
  initWishlist();
  initScrollAnimations();
});

// ========================================
// Theme Toggle
// ========================================
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
}

// ========================================
// Navigation
// ========================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
  
  // Set active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

// ========================================
// Featured Cars
// ========================================
function initFeaturedCars() {
  const featuredGrid = document.getElementById('featuredGrid');
  
  if (featuredGrid && typeof carsData !== 'undefined') {
    const featuredCars = carsData.filter(car => car.featured).slice(0, 6);
    
    featuredGrid.innerHTML = featuredCars.map(car => createCarCard(car)).join('');
    
    // Add wishlist functionality to cards
    initCarCardWishlist();
  }
}

function createCarCard(car) {
  const wishlist = getWishlist();
  const isInWishlist = wishlist.includes(car.id);
  
  return `
    <article class="car-card" data-car-id="${car.id}">
      <div class="car-card-image">
        <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
        ${car.new ? '<span class="car-card-badge">New</span>' : ''}
        <button class="car-card-wishlist ${isInWishlist ? 'active' : ''}" data-id="${car.id}" aria-label="Add to wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
      <div class="car-card-content">
        <span class="car-card-brand">${car.brand}</span>
        <h3 class="car-card-title">${car.model}</h3>
        <div class="car-card-specs">
          <div class="spec-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            ${car.acceleration}
          </div>
          <div class="spec-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            ${car.horsepower} HP
          </div>
          <div class="spec-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"></path>
            </svg>
            ${car.fuel}
          </div>
        </div>
        <div class="car-card-footer">
          <span class="car-card-price">$${car.price.toLocaleString()}</span>
          <a href="car-details.html?id=${car.id}" class="car-card-link">
            View Details
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

function initCarCardWishlist() {
  document.querySelectorAll('.car-card-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const carId = parseInt(btn.dataset.id);
      toggleWishlist(carId);
      btn.classList.toggle('active');
    });
  });
}

// ========================================
// Wishlist
// ========================================
function getWishlist() {
  return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  updateWishlistCount();
}

function toggleWishlist(carId) {
  const wishlist = getWishlist();
  const index = wishlist.indexOf(carId);
  
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(carId);
  }
  
  saveWishlist(wishlist);
}

function updateWishlistCount() {
  const countElement = document.getElementById('wishlistCount');
  if (countElement) {
    const wishlist = getWishlist();
    countElement.textContent = wishlist.length;
  }
}

function initWishlist() {
  updateWishlistCount();
}

// ========================================
// Counter Animation
// ========================================
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  
  if (counters.length === 0) return;
  
  const observerOptions = {
    threshold: 0.5
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.count);
        animateCounter(counter, target);
        observer.unobserve(counter);
      }
    });
  }, observerOptions);
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(start + (target - start) * easeOutQuart);
    
    element.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target;
    }
  }
  
  requestAnimationFrame(update);
}

// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.car-card, .brand-card, .testimonial-card, .feature-item');
  
  if (animatedElements.length === 0) return;
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
}

// ========================================
// Utility Functions
// ========================================
function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(price);
}

function getUrlParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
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

// ========================================
// Export for other pages
// ========================================
window.EliteMotors = {
  getWishlist,
  saveWishlist,
  toggleWishlist,
  updateWishlistCount,
  createCarCard,
  formatPrice,
  getUrlParam,
  debounce
};
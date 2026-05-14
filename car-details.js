// Car Details Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  loadCarDetails();
});

let currentCar = null;
let currentImageIndex = 0;
let rotation = 0;

function loadCarDetails() {
  const carId = parseInt(window.EliteMotors.getUrlParam('id'));
  const container = document.getElementById('carDetailsPage');
  
  if (!carId || typeof carsData === 'undefined') {
    showError(container);
    return;
  }
  
  currentCar = carsData.find(car => car.id === carId);
  
  if (!currentCar) {
    showError(container);
    return;
  }
  
  // Update page title
  document.title = `${currentCar.brand} ${currentCar.model} | Elite Motors`;
  
  // Render car details
  container.innerHTML = renderCarDetails(currentCar);
  
  // Initialize interactions
  initGallery();
  init360View();
  initWishlistButton();
  animatePerformanceBars();
  loadRelatedCars();
}

function showError(container) {
  container.innerHTML = `
    <div class="container" style="padding: 100px 0; text-align: center;">
      <h2>Vehicle Not Found</h2>
      <p style="margin: 20px 0;">The vehicle you&apos;re looking for doesn&apos;t exist or has been removed.</p>
      <a href="collection.html" class="btn btn-primary">Browse Collection</a>
    </div>
  `;
}

function renderCarDetails(car) {
  const wishlist = window.EliteMotors.getWishlist();
  const isInWishlist = wishlist.includes(car.id);
  
  return `
    <!-- Car Hero -->
    <section class="container">
      <div class="car-hero">
        <!-- Gallery -->
        <div class="car-gallery">
          <div class="gallery-main">
            <img src="${car.image}" alt="${car.brand} ${car.model}" id="mainImage">
            <button class="gallery-nav prev" id="prevBtn" aria-label="Previous image">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M15 18l-6-6 6-6"></path>
              </svg>
            </button>
            <button class="gallery-nav next" id="nextBtn" aria-label="Next image">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 18l6-6-6-6"></path>
              </svg>
            </button>
          </div>
          <div class="gallery-thumbnails" id="thumbnails">
            ${car.images.map((img, i) => `
              <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
                <img src="${img}" alt="${car.brand} ${car.model} view ${i + 1}">
              </div>
            `).join('')}
          </div>
        </div>
        
        <!-- Car Info -->
        <div class="car-info">
          <div class="car-info-header">
            <span class="car-brand-badge">
              ${car.new ? '<span style="width:6px;height:6px;background:var(--color-gold);border-radius:50%;"></span>' : ''}
              ${car.brand}
            </span>
            <h1 class="car-title">${car.model}</h1>
            <p class="car-year">${car.year} Model</p>
          </div>
          
          <div class="car-price-section">
            <div>
              <span class="car-price">$${car.price.toLocaleString()}</span>
              <p class="car-price-note">*Price excludes taxes and fees</p>
            </div>
            <div class="price-actions">
              <button class="btn btn-icon btn-outline wishlist-detail-btn ${isInWishlist ? 'active' : ''}" id="wishlistBtn" aria-label="Add to wishlist">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="${isInWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
          </div>
          
          <!-- Specs Grid -->
          <div class="specs-grid">
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.horsepower}</span>
              <span class="spec-card-label">Horsepower</span>
            </div>
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 6v6l4 2"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.acceleration}</span>
              <span class="spec-card-label">0-60 mph</span>
            </div>
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.topSpeed}</span>
              <span class="spec-card-label">Top Speed</span>
            </div>
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.fuel}</span>
              <span class="spec-card-label">Fuel Type</span>
            </div>
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect>
                  <path d="M17 2l-5 5-5-5"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.transmission}</span>
              <span class="spec-card-label">Transmission</span>
            </div>
            <div class="spec-card">
              <div class="spec-card-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path>
                </svg>
              </div>
              <span class="spec-card-value">${car.drivetrain}</span>
              <span class="spec-card-label">Drivetrain</span>
            </div>
          </div>
          
          <!-- Description -->
          <div class="car-description">
            <h3>About This Vehicle</h3>
            <p>${car.description}</p>
          </div>
          
          <!-- Performance -->
          <div class="performance-section">
            <h3>Performance Metrics</h3>
            <div class="performance-bar">
              <div class="performance-label">
                <span>Power</span>
                <span>${car.horsepower} HP</span>
              </div>
              <div class="performance-track">
                <div class="performance-fill" data-width="${Math.min((car.horsepower / 1600) * 100, 100)}"></div>
              </div>
            </div>
            <div class="performance-bar">
              <div class="performance-label">
                <span>Acceleration</span>
                <span>${car.acceleration}</span>
              </div>
              <div class="performance-track">
                <div class="performance-fill" data-width="${Math.max(100 - (parseFloat(car.acceleration) * 20), 20)}"></div>
              </div>
            </div>
            <div class="performance-bar">
              <div class="performance-label">
                <span>Top Speed</span>
                <span>${car.topSpeed}</span>
              </div>
              <div class="performance-track">
                <div class="performance-fill" data-width="${Math.min((parseInt(car.topSpeed) / 300) * 100, 100)}"></div>
              </div>
            </div>
          </div>
          
          <!-- CTA -->
          <div class="car-cta">
            <a href="contact.html?car=${car.id}" class="btn btn-primary btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              Schedule Test Drive
            </a>
            <a href="contact.html?car=${car.id}&inquiry=true" class="btn btn-outline btn-lg">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Make Inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 360 View -->
    <section class="view-360-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Interactive</span>
          <h2 class="section-title">360&deg; <span class="gold-gradient">View</span></h2>
          <p class="section-subtitle">Drag to rotate and explore every angle</p>
        </div>
        <div class="view-360-container">
          <div class="view-360-wrapper" id="view360">
            <img src="${car.image}" alt="${car.brand} ${car.model} 360 view" id="rotateImage">
          </div>
          <div class="view-360-hint">
            <div class="rotation-indicator">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 4v6h6M23 20v-6h-6"></path>
                <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
              </svg>
              <span id="rotationDegree">0&deg;</span>
            </div>
            <span>Drag left or right to rotate</span>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Related Cars -->
    <section class="related-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Similar Vehicles</span>
          <h2 class="section-title">You May Also <span class="gold-gradient">Like</span></h2>
        </div>
        <div class="related-grid" id="relatedGrid">
          <!-- Loaded by JS -->
        </div>
      </div>
    </section>
  `;
}

// ========================================
// Gallery
// ========================================
function initGallery() {
  if (!currentCar) return;
  
  const mainImage = document.getElementById('mainImage');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const thumbnails = document.querySelectorAll('.gallery-thumb');
  
  if (!mainImage || !currentCar.images) return;
  
  const images = currentCar.images;
  
  function updateImage(index) {
    currentImageIndex = index;
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
      mainImage.src = images[index];
      mainImage.style.opacity = '1';
    }, 200);
    
    thumbnails.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }
  
  prevBtn?.addEventListener('click', () => {
    const newIndex = currentImageIndex === 0 ? images.length - 1 : currentImageIndex - 1;
    updateImage(newIndex);
  });
  
  nextBtn?.addEventListener('click', () => {
    const newIndex = currentImageIndex === images.length - 1 ? 0 : currentImageIndex + 1;
    updateImage(newIndex);
  });
  
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const index = parseInt(thumb.dataset.index);
      updateImage(index);
    });
  });
}

// ========================================
// 360 View
// ========================================
function init360View() {
  const view360 = document.getElementById('view360');
  const rotateImage = document.getElementById('rotateImage');
  const rotationDegree = document.getElementById('rotationDegree');
  
  if (!view360 || !rotateImage) return;
  
  let isDragging = false;
  let startX = 0;
  
  view360.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    view360.style.cursor = 'grabbing';
  });
  
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - startX;
    rotation += deltaX * 0.5;
    startX = e.clientX;
    
    rotateImage.style.transform = `perspective(1000px) rotateY(${rotation}deg)`;
    rotationDegree.textContent = `${Math.round(rotation % 360)}\u00B0`;
  });
  
  document.addEventListener('mouseup', () => {
    isDragging = false;
    view360.style.cursor = 'grab';
  });
  
  // Touch support
  view360.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
  });
  
  view360.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    
    const deltaX = e.touches[0].clientX - startX;
    rotation += deltaX * 0.5;
    startX = e.touches[0].clientX;
    
    rotateImage.style.transform = `perspective(1000px) rotateY(${rotation}deg)`;
    rotationDegree.textContent = `${Math.round(rotation % 360)}\u00B0`;
  });
  
  view360.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// ========================================
// Wishlist
// ========================================
function initWishlistButton() {
  const wishlistBtn = document.getElementById('wishlistBtn');
  
  if (!wishlistBtn || !currentCar) return;
  
  wishlistBtn.addEventListener('click', () => {
    window.EliteMotors.toggleWishlist(currentCar.id);
    wishlistBtn.classList.toggle('active');
    
    const svg = wishlistBtn.querySelector('svg');
    const isActive = wishlistBtn.classList.contains('active');
    svg.setAttribute('fill', isActive ? 'currentColor' : 'none');
  });
}

// ========================================
// Performance Bars
// ========================================
function animatePerformanceBars() {
  const fills = document.querySelectorAll('.performance-fill');
  
  setTimeout(() => {
    fills.forEach(fill => {
      const width = fill.dataset.width;
      fill.style.width = `${width}%`;
    });
  }, 500);
}

// ========================================
// Related Cars
// ========================================
function loadRelatedCars() {
  if (!currentCar || typeof carsData === 'undefined') return;
  
  const relatedGrid = document.getElementById('relatedGrid');
  if (!relatedGrid) return;
  
  // Get related cars (same brand or similar price range)
  const related = carsData
    .filter(car => car.id !== currentCar.id)
    .filter(car => car.brand === currentCar.brand || Math.abs(car.price - currentCar.price) < 200000)
    .slice(0, 3);
  
  relatedGrid.innerHTML = related.map(car => window.EliteMotors.createCarCard(car)).join('');
  
  // Re-init wishlist buttons
  document.querySelectorAll('.car-card-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const carId = parseInt(btn.dataset.id);
      window.EliteMotors.toggleWishlist(carId);
      btn.classList.toggle('active');
    });
  });
}
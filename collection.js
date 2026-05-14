// Collection Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initBrandFilters();
  initFilterListeners();
  initViewToggle();
  initMobileFilters();
  applyFilters();
  
  // Check for URL params (e.g., from brand links)
  const brandParam = window.EliteMotors.getUrlParam('brand');
  if (brandParam) {
    selectBrandFromUrl(brandParam);
  }
});

// State
let currentFilters = {
  search: '',
  brands: [],
  maxPrice: 4000000,
  fuelTypes: ['Petrol', 'Hybrid', 'Electric'],
  drivetrains: ['AWD', 'RWD'],
  sort: 'featured'
};

let currentView = 'grid';

// ========================================
// Initialize Brand Filters
// ========================================
function initBrandFilters() {
  const brandFiltersContainer = document.getElementById('brandFilters');
  if (!brandFiltersContainer || typeof brandsData === 'undefined') return;
  
  const brands = [...new Set(carsData.map(car => car.brand))];
  
  brandFiltersContainer.innerHTML = brands.map(brand => `
    <label class="filter-checkbox">
      <input type="checkbox" value="${brand}" checked>
      <span>${brand}</span>
    </label>
  `).join('');
  
  // Initialize all brands as selected
  currentFilters.brands = brands;
}

// ========================================
// Filter Listeners
// ========================================
function initFilterListeners() {
  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', window.EliteMotors.debounce((e) => {
      currentFilters.search = e.target.value.toLowerCase();
      applyFilters();
    }, 300));
  }
  
  // Brand checkboxes
  document.getElementById('brandFilters')?.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
      updateFilterArray('brands', e.target.value, e.target.checked);
      applyFilters();
    }
  });
  
  // Price range
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  if (priceRange) {
    priceRange.addEventListener('input', (e) => {
      currentFilters.maxPrice = parseInt(e.target.value);
      priceValue.textContent = currentFilters.maxPrice >= 4000000 
        ? '$4,000,000+' 
        : `$${currentFilters.maxPrice.toLocaleString()}`;
      applyFilters();
    });
  }
  
  // Fuel type checkboxes
  document.getElementById('fuelFilters')?.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
      updateFilterArray('fuelTypes', e.target.value, e.target.checked);
      applyFilters();
    }
  });
  
  // Drivetrain checkboxes
  document.getElementById('drivetrainFilters')?.addEventListener('change', (e) => {
    if (e.target.type === 'checkbox') {
      updateFilterArray('drivetrains', e.target.value, e.target.checked);
      applyFilters();
    }
  });
  
  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentFilters.sort = e.target.value;
      applyFilters();
    });
  }
  
  // Clear filters
  document.getElementById('clearFilters')?.addEventListener('click', clearAllFilters);
  document.getElementById('resetFilters')?.addEventListener('click', clearAllFilters);
}

function updateFilterArray(filterName, value, isChecked) {
  if (isChecked) {
    if (!currentFilters[filterName].includes(value)) {
      currentFilters[filterName].push(value);
    }
  } else {
    currentFilters[filterName] = currentFilters[filterName].filter(v => v !== value);
  }
}

function clearAllFilters() {
  // Reset search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';
  
  // Reset price
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  if (priceRange) {
    priceRange.value = 4000000;
    priceValue.textContent = '$4,000,000+';
  }
  
  // Check all checkboxes
  document.querySelectorAll('.filter-checkbox input').forEach(cb => cb.checked = true);
  
  // Reset state
  const brands = [...new Set(carsData.map(car => car.brand))];
  currentFilters = {
    search: '',
    brands: brands,
    maxPrice: 4000000,
    fuelTypes: ['Petrol', 'Hybrid', 'Electric'],
    drivetrains: ['AWD', 'RWD'],
    sort: 'featured'
  };
  
  // Reset sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = 'featured';
  
  applyFilters();
}

// ========================================
// Apply Filters
// ========================================
function applyFilters() {
  if (typeof carsData === 'undefined') return;
  
  let filteredCars = [...carsData];
  
  // Search filter
  if (currentFilters.search) {
    filteredCars = filteredCars.filter(car => 
      car.brand.toLowerCase().includes(currentFilters.search) ||
      car.model.toLowerCase().includes(currentFilters.search)
    );
  }
  
  // Brand filter
  filteredCars = filteredCars.filter(car => 
    currentFilters.brands.includes(car.brand)
  );
  
  // Price filter
  filteredCars = filteredCars.filter(car => 
    car.price <= currentFilters.maxPrice
  );
  
  // Fuel type filter
  filteredCars = filteredCars.filter(car => 
    currentFilters.fuelTypes.includes(car.fuel)
  );
  
  // Drivetrain filter
  filteredCars = filteredCars.filter(car => 
    currentFilters.drivetrains.includes(car.drivetrain)
  );
  
  // Sort
  filteredCars = sortCars(filteredCars, currentFilters.sort);
  
  renderCars(filteredCars);
}

function sortCars(cars, sortBy) {
  switch (sortBy) {
    case 'price-low':
      return cars.sort((a, b) => a.price - b.price);
    case 'price-high':
      return cars.sort((a, b) => b.price - a.price);
    case 'name':
      return cars.sort((a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`));
    case 'horsepower':
      return cars.sort((a, b) => b.horsepower - a.horsepower);
    case 'featured':
    default:
      return cars.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }
}

// ========================================
// Render Cars
// ========================================
function renderCars(cars) {
  const carsGrid = document.getElementById('carsGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  
  if (!carsGrid) return;
  
  // Update count
  if (resultsCount) {
    resultsCount.textContent = cars.length;
  }
  
  // Show/hide empty state
  if (cars.length === 0) {
    carsGrid.innerHTML = '';
    emptyState?.classList.remove('hidden');
    return;
  }
  
  emptyState?.classList.add('hidden');
  
  // Render cards
  carsGrid.innerHTML = cars.map(car => window.EliteMotors.createCarCard(car)).join('');
  
  // Apply current view
  carsGrid.classList.toggle('list-view', currentView === 'list');
  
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
  
  // Add animation
  document.querySelectorAll('.car-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 50);
  });
}

// ========================================
// View Toggle
// ========================================
function initViewToggle() {
  const viewBtns = document.querySelectorAll('.view-btn');
  const carsGrid = document.getElementById('carsGrid');
  
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentView = btn.dataset.view;
      carsGrid?.classList.toggle('list-view', currentView === 'list');
    });
  });
}

// ========================================
// Mobile Filters
// ========================================
function initMobileFilters() {
  const mobileFilterBtn = document.getElementById('mobileFilterBtn');
  const filtersSidebar = document.getElementById('filtersSidebar');
  
  if (!mobileFilterBtn || !filtersSidebar) return;
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.className = 'filter-overlay';
  document.body.appendChild(overlay);
  
  mobileFilterBtn.addEventListener('click', () => {
    filtersSidebar.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  
  overlay.addEventListener('click', () => {
    filtersSidebar.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });
}

// ========================================
// URL Param Handling
// ========================================
function selectBrandFromUrl(brandParam) {
  // Uncheck all brands first
  document.querySelectorAll('#brandFilters input').forEach(cb => {
    cb.checked = false;
  });
  
  // Find and check the matching brand
  const normalizedParam = brandParam.toLowerCase().replace('-', ' ');
  
  document.querySelectorAll('#brandFilters input').forEach(cb => {
    const brandName = cb.value.toLowerCase().replace('-', ' ');
    if (brandName.includes(normalizedParam) || normalizedParam.includes(brandName)) {
      cb.checked = true;
    }
  });
  
  // Update filter state
  currentFilters.brands = [];
  document.querySelectorAll('#brandFilters input:checked').forEach(cb => {
    currentFilters.brands.push(cb.value);
  });
  
  applyFilters();
}
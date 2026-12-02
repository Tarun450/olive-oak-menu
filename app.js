/**
 * Olive & Oak - Premium Restaurant QR Menu
 * Main application logic
 */

// ========================================
// CONFIGURATION & STATE
// ========================================

const CONFIG = {
  qrCodeApi: 'https://api.qrserver.com/v1/create-qr-code/',
  qrSize: 512,
  qrEcc: 'H',
  menuDataPath: 'data/menu.json',
};

let state = {
  menuData: null,
  activeCategory: 'All',
  imagesLoaded: new Set(),
  qrCodeUrl: '',
  // Set true while a programmatic (clicked) scroll is in flight so the
  // scroll-spy doesn't immediately overwrite the tab the user just chose.
  spyPaused: false,
  spyPauseTimer: null,
};

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
  categoryNavInner: document.getElementById('categoryNavInner'),
  mainContent: document.getElementById('main'),
  qrWrapper: document.getElementById('qrWrapper'),
  qrDownloadBtn: document.getElementById('qrDownload'),
};

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatPrice(price) {
  return price;
}

function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// ========================================
// DATA LOADING
// ========================================

async function loadMenuData() {
  try {
    const response = await fetch(CONFIG.menuDataPath);
    if (!response.ok) {
      throw new Error(`Failed to load menu data: ${response.status}`);
    }
    state.menuData = await response.json();
    return state.menuData;
  } catch (error) {
    console.error('Error loading menu data:', error);
    showError('Unable to load menu. Please try again later.');
    return null;
  }
}

function showError(message) {
  elements.mainContent.innerHTML = `
    <div class="container" style="padding: var(--space-16) var(--space-4); text-align: center;">
      <p style="font-family: var(--font-sans); font-size: 16px; font-weight: 300; color: var(--color-muted-fg);">
        ${message}
      </p>
    </div>
  `;
}

// ========================================
// QR CODE GENERATION
// ========================================

function generateQrCodeUrl(targetUrl) {
  const params = new URLSearchParams({
    size: `${CONFIG.qrSize}x${CONFIG.qrSize}`,
    data: targetUrl,
    ecc: CONFIG.qrEcc,
    format: 'png',
    margin: 2,
    color: '1a1a1a',
    bgcolor: 'faf8f5',
  });
  return `${CONFIG.qrCodeApi}?${params.toString()}`;
}

function renderQrCode() {
  // Use the current page URL for the QR code
  const currentUrl = window.location.href.split('?')[0].split('#')[0];
  state.qrCodeUrl = generateQrCodeUrl(currentUrl);
  
  elements.qrWrapper.innerHTML = `
    <img 
      src="${state.qrCodeUrl}" 
      alt="QR code linking to Olive & Oak menu"
      width="160" 
      height="160"
      loading="lazy"
      decoding="async"
    >
  `;
}

async function downloadQrCode() {
  try {
    const response = await fetch(state.qrCodeUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'olive-oak-menu-qr.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Failed to download QR code:', error);
    alert('Failed to download QR code. Please try again.');
  }
}

// ========================================
// CATEGORY NAVIGATION
// ========================================

function renderCategories() {
  if (!state.menuData) return;
  
  const categories = state.menuData.categories;
  // Panels only exist for categories that have items (i.e. everything except "All")
  const categoriesWithPanels = new Set(
    state.menuData.menuItems.map(item => item.category)
  );
  
  elements.categoryNavInner.innerHTML = categories.map((category, index) => {
    const hasPanel = categoriesWithPanels.has(category);
    const panelId = `menu-panel-${category.toLowerCase().replace(/\s+/g, '-')}`;
    const isActive = category === state.activeCategory;
    
    return `
    <button 
      class="category-btn ${isActive ? 'active' : ''}"
      data-category="${category}"
      role="tab"
      aria-selected="${isActive}"
      ${hasPanel ? `aria-controls="${panelId}"` : ''}
      ${index === 0 ? 'tabindex="0"' : 'tabindex="-1"'}
    >
      ${category}
    </button>
  `;
  }).join('');
  
  // Add click handlers
  elements.categoryNavInner.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => handleCategoryClick(btn.dataset.category));
    btn.addEventListener('keydown', (e) => handleCategoryKeydown(e, btn.dataset.category));
  });
  
  // Update fade indicators visibility
  updateCategoryNavFades();
}

function handleCategoryClick(category) {
  if (category === state.activeCategory) return;
  
  state.activeCategory = category;
  
  // Pause the scroll-spy so it doesn't fight the smooth scroll we're about
  // to trigger and flip the active tab back to whatever section we pass.
  pauseScrollSpy();
  
  // Update active state
  elements.categoryNavInner.querySelectorAll('.category-btn').forEach(btn => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive);
    btn.tabIndex = isActive ? 0 : -1;
  });
  
  // Scroll to category section
  const targetId = `menu-panel-${category.toLowerCase().replace(/\s+/g, '-')}`;
  const targetElement = document.getElementById(targetId);
  
  if (targetElement) {
    const navHeight = document.querySelector('.category-nav').offsetHeight;
    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  } else {
    // "All" (or a category with no panel) scrolls back to the start of the menu
    const firstSection = document.querySelector('.menu-section');
    const navHeight = document.querySelector('.category-nav').offsetHeight;
    const targetPosition = firstSection
      ? firstSection.getBoundingClientRect().top + window.scrollY - navHeight
      : 0;
    
    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: 'smooth'
    });
  }
  
  // Update fade indicators
  updateCategoryNavFades();
}

// Temporarily disables the scroll-spy so a user-initiated scroll isn't
// immediately overridden by section detection.
function pauseScrollSpy(duration = 900) {
  state.spyPaused = true;
  clearTimeout(state.spyPauseTimer);
  state.spyPauseTimer = setTimeout(() => {
    state.spyPaused = false;
  }, duration);
}

function handleCategoryKeydown(event, category) {
  const buttons = Array.from(elements.categoryNavInner.querySelectorAll('.category-btn'));
  const currentIndex = buttons.findIndex(btn => btn.dataset.category === category);
  
  let newIndex = currentIndex;
  
  switch (event.key) {
    case 'ArrowRight':
      event.preventDefault();
      newIndex = Math.min(currentIndex + 1, buttons.length - 1);
      break;
    case 'ArrowLeft':
      event.preventDefault();
      newIndex = Math.max(currentIndex - 1, 0);
      break;
    case 'Home':
      event.preventDefault();
      newIndex = 0;
      break;
    case 'End':
      event.preventDefault();
      newIndex = buttons.length - 1;
      break;
    case 'Enter':
    case ' ':
      event.preventDefault();
      handleCategoryClick(category);
      return;
    default:
      return;
  }
  
  buttons[newIndex].focus();
  buttons[newIndex].click();
}

function updateCategoryNavFades() {
  const navInner = elements.categoryNavInner;
  const fadeLeft = document.querySelector('.category-nav-fade-left');
  const fadeRight = document.querySelector('.category-nav-fade-right');
  
  if (!navInner || !fadeLeft || !fadeRight) return;
  
  const { scrollLeft, scrollWidth, clientWidth } = navInner;
  
  fadeLeft.style.opacity = scrollLeft > 10 ? '1' : '0';
  fadeRight.style.opacity = scrollLeft + clientWidth < scrollWidth - 10 ? '1' : '0';
}

// ========================================
// MENU RENDERING
// ========================================

function renderMenu() {
  if (!state.menuData) return;
  
  const { categories, menuItems, restaurant } = state.menuData;
  const displayCategories = categories.filter(c => c !== 'All');
  
  elements.mainContent.innerHTML = displayCategories.map(category => {
    const items = menuItems.filter(item => item.category === category);
    
    if (items.length === 0) return '';
    
    return `
      <section 
        class="menu-section" 
        id="menu-panel-${category.toLowerCase().replace(/\s+/g, '-')}"
        role="tabpanel"
        aria-labelledby="category-${category.toLowerCase().replace(/\s+/g, '-')}"
      >
        <div class="container">
          <header class="section-header">
            <h2 class="section-title" id="category-${category.toLowerCase().replace(/\s+/g, '-')}">${category}</h2>
            <div class="section-divider"></div>
          </header>
          
          <div class="menu-grid" role="list">
            ${items.map(item => renderMenuItem(item)).join('')}
          </div>
        </div>
      </section>
    `;
  }).join('');
  
  // Initialize image loading observers
  initImageLazyLoading();
}

function renderMenuItem(item) {
  return `
    <article class="menu-item" role="listitem">
      <div class="menu-item-image-wrapper">
        <img 
          class="menu-item-image loading"
          src="${item.image}"
          alt="${item.imageAlt}"
          loading="lazy"
          decoding="async"
          width="800"
          height="600"
        >
      </div>
      <div class="menu-item-content">
        <div class="menu-item-header">
          <h3 class="menu-item-name">${item.name}</h3>
          <span class="menu-item-price">${formatPrice(item.price)}</span>
        </div>
        <p class="menu-item-description">${item.description}</p>
      </div>
    </article>
  `;
}

// ========================================
// IMAGE LAZY LOADING
// ========================================

function initImageLazyLoading() {
  const images = document.querySelectorAll('.menu-item-image');
  
  // Native lazy loading with blur-up transition on load
  images.forEach(img => {
    img.addEventListener('load', () => {
      img.classList.remove('loading');
      img.classList.add('loaded');
    }, { once: true });
    
    img.addEventListener('error', () => {
      // On error, remove the blur state so we don't leave a broken placeholder
      img.classList.remove('loading');
      img.classList.add('loaded');
    }, { once: true });
    
    // If the image is already cached (from browser cache), it may have loaded
    // before we attached the listener. Check complete state.
    if (img.complete) {
      img.classList.remove('loading');
      img.classList.add('loaded');
    }
  });
}

// ========================================
// SCROLL HANDLERS
// ========================================

const handleScroll = throttle(() => {
  updateCategoryNavFades();
}, 50);

function initScrollHandlers() {
  window.addEventListener('scroll', handleScroll, { passive: true });
  
  // Also update on resize
  window.addEventListener('resize', debounce(updateCategoryNavFades, 100));
}

// ========================================
// INITIALIZATION
// ========================================

async function init() {
  // Load menu data
  await loadMenuData();
  
  if (!state.menuData) return;
  
  // Render components
  renderCategories();
  renderMenu();
  renderQrCode();
  
  // Initialize handlers
  initScrollHandlers();
  
  // QR code download
  elements.qrDownloadBtn.addEventListener('click', downloadQrCode);
  
  // Handle hash navigation on load
  if (window.location.hash) {
    const hash = window.location.hash.slice(1);
    const category = state.menuData.categories.find(c => 
      c.toLowerCase().replace(/\s+/g, '-') === hash
    );
    if (category) {
      // Small delay to ensure DOM is ready
      setTimeout(() => handleCategoryClick(category), 100);
    }
  }
  
  // Update active category based on scroll position
  initScrollSpy();
}

function initScrollSpy() {
  const sections = document.querySelectorAll('.menu-section[id^="menu-panel-"]');
  const navHeight = document.querySelector('.category-nav').offsetHeight;
  
  const observer = new IntersectionObserver((entries) => {
    if (state.spyPaused) return;
    
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const category = entry.target.id.replace('menu-panel-', '')
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        // Find matching category button
        const btn = elements.categoryNavInner.querySelector(`[data-category="${category}"]`);
        if (btn && !btn.classList.contains('active')) {
          elements.categoryNavInner.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
            b.tabIndex = -1;
          });
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');
          btn.tabIndex = 0;
          
          state.activeCategory = category;
          updateCategoryNavFades();
        }
      }
    });
  }, {
    rootMargin: `-${navHeight}px 0px -60% 0px`,
    threshold: 0
  });
  
  sections.forEach(section => observer.observe(section));
}

// ========================================
// START APPLICATION
// ========================================

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for debugging
window.OliveAndOak = {
  state,
  elements,
  CONFIG,
};
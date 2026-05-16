/* ============================================================
   COMBINED JAVASCRIPT
   Menggabungkan: script.js + main.js
   Digunakan oleh semua halaman HTML
   ============================================================ */

/* ============================================================
   BAGIAN 1: script.js (portfolio landing page)
   ============================================================ */
// Initialize AOS
AOS.init({
  duration: 800,
  once: false,
  mirror: true,
  offset: 100
});

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  
  setTimeout(() => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
  }, 50);
});

// Hover effect on interactive elements
const interactiveElements = document.querySelectorAll('a, button, .btn, .feature-card, .pricing-card, .step-item, .dropdown-custom, .package-illustration, .hero-visual, .testimonial-card, [data-feature], [data-package-feature], [data-footer-link], [data-social], [data-legal], .login-btn, .input-field, .close-modal');

interactiveElements.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
  });
  
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
  });
});

// Efek cahaya mengikuti kursor pada login button
const loginBtn = document.querySelector('.login-btn');
const loginGlow = document.querySelector('.login-glow');

if (loginBtn) {
  loginBtn.addEventListener('mousemove', (e) => {
    const rect = loginBtn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    loginBtn.style.setProperty('--x', x + 'px');
    loginBtn.style.setProperty('--y', y + 'px');
    loginGlow.style.setProperty('--mouse-x', x + 'px');
    loginGlow.style.setProperty('--mouse-y', y + 'px');
  });
}

// Scroll Reveal for sections
const sections = document.querySelectorAll('section');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// Toast notification system
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

function closeModal() {
  const modal = document.getElementById('loginModal');
  modal.classList.remove('show');
  setTimeout(() => {
    modal.style.display = 'none';
  }, 300);
  document.body.style.overflow = 'auto';
}

function openModal() {
  const modal = document.getElementById('loginModal');
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
}

function togglePassword() {
  const passwordInput = document.getElementById('loginPassword');
  const toggleIcon = document.getElementById('toggleIcon');
  
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleIcon.classList.remove('fa-eye');
    toggleIcon.classList.add('fa-eye-slash');
  } else {
    passwordInput.type = 'password';
    toggleIcon.classList.remove('fa-eye-slash');
    toggleIcon.classList.add('fa-eye');
  }
}

// Smooth scroll function with offset for sticky navbar
function scrollToElement(element) {
  if (element) {
    const navbarHeight = document.querySelector('.navbar-wrapper').offsetHeight;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
}

// ========== SCROLL POSITION MEMORY ==========
// Save scroll position before leaving the page
function saveScrollPosition() {
  const scrollPosition = window.scrollY || document.documentElement.scrollTop;
  localStorage.setItem('homepageScrollPosition', scrollPosition);
  localStorage.setItem('homepageReturning', 'true');
}

// Restore scroll position when returning to the page
function restoreScrollPosition() {
  const isReturning = localStorage.getItem('homepageReturning');
  
  if (isReturning === 'true') {
    const savedPosition = localStorage.getItem('homepageScrollPosition');
    
    if (savedPosition !== null) {
      const scrollPosition = parseInt(savedPosition, 10);
      
      // Restore scroll position
      setTimeout(() => {
        window.scrollTo({
          top: scrollPosition,
          behavior: 'auto'
        });
      }, 100);
      
      // Clear the flag
      localStorage.removeItem('homepageReturning');
    }
  }
}

// Check if we're returning to this page
document.addEventListener('DOMContentLoaded', function() {
  // Restore scroll position when returning from another page
  restoreScrollPosition();
  
  // ========== STICKY NAVBAR SCROLL EFFECT ==========
  const navbarWrapper = document.querySelector('.navbar-wrapper');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbarWrapper.classList.add('scrolled');
    } else {
      navbarWrapper.classList.remove('scrolled');
    }
  });

  // ========== MOBILE MENU ==========
  const mobileMenuBtn = document.querySelector('[data-action="mobilemenu"]');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      const navMenu = document.querySelector('.nav-menu');
      if (navMenu.style.display === 'none' || navMenu.style.display === '') {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '80px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'white';
        navMenu.style.padding = '20px';
        navMenu.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        navMenu.style.zIndex = '999';
      } else {
        navMenu.style.display = 'none';
      }
    });
  }

  // ========== NAVIGATION LINKS ==========
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = this.dataset.nav;
      let targetElement;
      
      switch(target) {
        case 'home':
          targetElement = document.querySelector('.hero');
          break;
        case 'features':
          targetElement = document.getElementById('features-section');
          break;
        case 'pricing':
          targetElement = document.getElementById('pricing-section');
          break;
        case 'process':
          targetElement = document.getElementById('process-section');
          break;
        case 'contact':
          targetElement = document.getElementById('contact-section');
          break;
      }
      
      if (targetElement) {
        scrollToElement(targetElement);
        showToast(`Navigating to ${target} section`, 2000);
      }
      
      // Close mobile menu if open
      const navMenu = document.querySelector('.nav-menu');
      if (window.innerWidth <= 900) {
        navMenu.style.display = 'none';
      }
    });
  });

  // ========== SIGN IN MODAL ==========
  document.querySelectorAll('[data-action="signin"]').forEach(btn => {
    btn.addEventListener('click', function() {
      openModal();
    });
  });

  // Close modal on overlay click
  const modalOverlay = document.querySelector('.modal-overlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  // Login submit
  const loginSubmitBtn = document.getElementById('loginSubmitBtn');
  if (loginSubmitBtn) {
    loginSubmitBtn.addEventListener('click', function() {
      const email = document.getElementById('loginEmail').value;
      const password = document.getElementById('loginPassword').value;
      
      if (email && password) {
        showToast('✅ Login successful! Welcome back.', 3000);
        closeModal();
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
      } else {
        showToast('❌ Please enter both email and password.', 3000);
      }
    });
  }

  // ========== GET STARTED BUTTONS ==========
  document.querySelectorAll('[data-action="getstarted"]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const pricingSection = document.getElementById('pricing-section');
      scrollToElement(pricingSection);
      showToast('🚀 Check out our pricing plans!', 2500);
    });
  });

  // ========== FEATURE CARDS ==========
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('click', function() {
      const feature = this.dataset.feature;
      const messages = {
        'design': '🎨 Discover our elegant and modern design solutions!',
        'analytics': '📊 Explore our high-end analytics capabilities!',
        'support': '💬 Our dedicated support team is ready 24/7!'
      };
      showToast(messages[feature] || '✨ Feature details coming soon!', 3000);
    });
  });

  // ========== PACKAGE FEATURES ==========
  document.querySelectorAll('[data-package-feature]').forEach(item => {
    item.addEventListener('click', function() {
      const feature = this.dataset.packageFeature;
      const messages = {
        'easy': '👍 Our applications are designed for maximum usability!',
        'charity': '❤️ We proudly support libraries and educational charities!',
        'scale': '📈 Perfect solution for agencies managing multiple clients!'
      };
      showToast(messages[feature] || 'Learn more about this feature', 2500);
    });
  });

  // ========== PROCESS STEPS ==========
  document.querySelectorAll('.step-item').forEach(step => {
    step.addEventListener('click', function() {
      const stepNum = this.dataset.step;
      const stepName = this.querySelector('p').textContent;
      const messages = {
        '1': '📋 Planning phase: We analyze requirements and create roadmap',
        '2': '🔍 Analysis phase: Deep dive into your business needs',
        '3': '🎯 Design phase: Creating beautiful and functional interfaces',
        '4': '⚙️ Development phase: Building robust and scalable solutions'
      };
      showToast(messages[stepNum] || `${stepName} - Learn more about our process`, 3000);
    });
  });

  // ========== BUY NOW BUTTONS ==========
  document.querySelectorAll('[data-package]').forEach(btn => {
    btn.addEventListener('click', function() {
      const pkg = this.dataset.package;
      let message = '';
      let details = '';
      
      if (pkg === 'Basic') {
        message = '🎉 Basic Package Selected';
        details = 'Price: $438 | Max 15 days | Basic Service';
      } else if (pkg === 'Standard') {
        message = '🎉 Standard Package Selected';
        details = 'Price: $621 | Max 20 days | Standard Service';
      } else if (pkg === 'Business') {
        message = '🎉 Business Package Selected';
        details = 'Price: $914 | Max 25 days | Business Service';
      }
      
      showToast(`${message} - ${details}`, 4000);
      
      setTimeout(() => {
        if (confirm(`${message}\n\n${details}\n\nProceed to checkout?`)) {
          showToast('✅ Redirecting to secure checkout...', 3000);
        }
      }, 100);
    });
  });

  // ========== CONTACT FORM ==========
  const contactSubmitBtn = document.getElementById('contactSubmitBtn');
  if (contactSubmitBtn) {
    contactSubmitBtn.addEventListener('click', function() {
      const messageInput = document.getElementById('contactMessage');
      if (messageInput.value.trim()) {
        showToast('📧 Thank you! Your message has been sent. We\'ll contact you soon.', 3500);
        messageInput.value = '';
      } else {
        showToast('⚠️ Please enter your email or message.', 3000);
      }
    });
  }

  // Allow Enter key for contact input
  const contactMessage = document.getElementById('contactMessage');
  if (contactMessage) {
    contactMessage.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        contactSubmitBtn.click();
      }
    });
  }

  // ========== DROPDOWN BUTTONS WITH SCROLL POSITION SAVE ==========
  document.querySelectorAll('[data-dropdown]').forEach(dropdown => {
    dropdown.addEventListener('click', function() {
      const type = this.dataset.dropdown;
      
      // Save scroll position before navigating
      saveScrollPosition();
      
      switch(type) {
        case 'technologies':
          window.location.href = 'technologies.html';
          break;
        case 'blog':
          window.location.href = 'blog.html';
          break;
        case 'webdev':
          window.location.href = 'web-development.html';
          break;
        case 'mobiledev':
          window.location.href = 'mobile-development.html';
          break;
        default:
          showToast('Page coming soon!', 3000);
      }
    });
  });

  // ========== NEWSLETTER SUBSCRIBE ==========
  const newsletterSubmitBtn = document.getElementById('newsletterSubmitBtn');
  if (newsletterSubmitBtn) {
    newsletterSubmitBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const email = emailInput.value.trim();
      
      if (email && email.includes('@') && email.includes('.')) {
        showToast('✨ Thanks for subscribing to our newsletter!', 3500);
        emailInput.value = '';
      } else if (email) {
        showToast('📧 Please enter a valid email address.', 3000);
      } else {
        showToast('📧 Please enter your email address.', 3000);
      }
    });
  }

  // Allow Enter key for newsletter
  const newsletterEmail = document.getElementById('newsletterEmail');
  if (newsletterEmail) {
    newsletterEmail.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        newsletterSubmitBtn.click();
      }
    });
  }

  // ========== SOCIAL LINKS ==========
  document.querySelectorAll('[data-social]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const platform = this.dataset.social;
      const messages = {
        'twitter': '🐦 Follow us on Twitter @SoftCore',
        'linkedin': '💼 Connect with us on LinkedIn',
        'github': '📦 Check out our open source projects on GitHub',
        'facebook': '👍 Like our Facebook page for updates'
      };
      showToast(messages[platform] || `Visit our ${platform} page`, 3000);
    });
  });

  // ========== FOOTER LINKS ==========
  document.querySelectorAll('[data-footer-link]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const linkType = this.dataset.footerLink;
      const linkText = this.textContent;
      
      const messages = {
        'features': '🚀 Explore our powerful features including modern design, analytics, and 24/7 support!',
        'pricing': '💰 Check out our flexible pricing plans starting from $438.',
        'integrations': '🔌 SoftCore integrates seamlessly with Slack, GitHub, Jira, and more!',
        'changelog': '📝 Version 2.5.0 - New analytics dashboard and bug fixes.',
        'roadmap': '🗺️ Upcoming: AI-powered analytics and mobile apps!',
        'about': '🏢 SoftCore - Leading software solutions provider since 2020.',
        'careers': '💼 Join our team! We\'re hiring developers and designers.',
        'blog': '📚 Latest article: "10 Ways to Optimize Your Software Development Process"',
        'press': '📰 SoftCore featured in TechCrunch, Forbes, and WSJ.',
        'contact': '📞 Contact us: support@softcore.com | +1 (555) 123-4567'
      };
      
      showToast(messages[linkType] || `📄 ${linkText} - Page coming soon!`, 3500);
      
      if (linkType === 'features') {
        const featuresSection = document.getElementById('features-section');
        if (featuresSection) scrollToElement(featuresSection);
      } else if (linkType === 'pricing') {
        const pricingSection = document.getElementById('pricing-section');
        if (pricingSection) scrollToElement(pricingSection);
      } else if (linkType === 'contact') {
        const contactSection = document.getElementById('contact-section');
        if (contactSection) scrollToElement(contactSection);
      }
      
      // Save scroll position when navigating to blog page
      if (linkType === 'blog') {
        saveScrollPosition();
        window.location.href = 'blog.html';
      }
    });
  });

  // ========== LEGAL LINKS ==========
  document.querySelectorAll('[data-legal]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const legalType = this.dataset.legal;
      const messages = {
        'privacy': '🔒 Privacy Policy - Last updated: January 2026',
        'terms': '📋 Terms of Service - Effective date: January 2026',
        'cookies': '🍪 Cookie Settings - Manage your preferences'
      };
      showToast(messages[legalType] || 'Legal information', 4000);
    });
  });

  // ========== ESCAPE KEY TO CLOSE MODAL ==========
  document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('loginModal');
    if (e.key === 'Escape' && modal.style.display === 'flex') {
      closeModal();
    }
  });

  // ========== PACKAGE ILLUSTRATION CLICK ==========
  const packageIllustration = document.querySelector('.package-illustration');
  if (packageIllustration) {
    packageIllustration.addEventListener('click', function() {
      showToast('🔧 Integrated solution - All-in-one platform for your business', 3000);
    });
  }

  // ========== HERO VISUAL CLICK ==========
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('click', function() {
      showToast('💡 Transform your business with our software solutions', 3000);
    });
  }

  // ========== LOGO CLICK ==========
  const logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('click', function() {
      const heroSection = document.querySelector('.hero');
      scrollToElement(heroSection);
      showToast('🏠 SoftCore - Software Solutions for Modern Business', 2500);
    });
  }

  // Welcome toast on page load (only if not returning from another page)
  const isReturning = localStorage.getItem('homepageReturning');
  if (isReturning !== 'true') {
    setTimeout(() => {
      showToast('👋 Welcome to SoftCore! Explore our software solutions.', 4000);
    }, 500);
  }
});

// Make functions globally available for onclick handlers
window.closeModal = closeModal;
window.openModal = openModal;
window.togglePassword = togglePassword;
window.showToast = showToast;

/* ============================================================
   BAGIAN 2: main.js (KICKZ - produk, cart, dll)
   ============================================================ */
/* ============================================================
   KICKZ - Global JavaScript
   Digunakan oleh: index.html, about.html, cart.html,
                   category.html, collection.html, payment.html
   ============================================================ */

/* ============================================================
   DATA PRODUK (shared across pages)
   ============================================================ */
const KICKZ_PRODUCTS = [
  { id: 1,  name: 'NEO TOKYO',       price: 249, desc: 'AF1 Custom - Cyberpunk Edition',        img: 'https://images.unsplash.com/photo-1600185365483-26f7a4cc7519?q=80&w=600', badge: '🔥 HOT',    category: 'high-top', isLimited: false, isBestseller: true,  tags: ['lokal', 'mall', 'bestseller'] },
  { id: 2,  name: 'CRIMSON WAVE',    price: 329, desc: 'Air Jordan 1 Low - Hand Painted',       img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600', badge: 'NEW',        category: 'high-top', isLimited: true,  isBestseller: false, tags: ['mall', 'limited'] },
  { id: 3,  name: 'MIDNIGHT MARBLE', price: 289, desc: 'Dunk Low - Marble Custom',              img: 'https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=600', badge: '⭐ BEST',   category: 'low-top',  isLimited: false, isBestseller: true,  tags: ['lokal', 'mall', 'bestseller'] },
  { id: 4,  name: 'GRAFFITI SOUL',   price: 219, originalPrice: 289, desc: 'Blazer Mid - Street Art Edition', img: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=600', badge: 'LIMITED',    category: 'high-top', isLimited: true,  isBestseller: false, tags: ['lokal', 'limited', 'diskon'] },
  { id: 5,  name: 'ARCTIC GLACIER',  price: 299, desc: 'Air Max 97 - Icy Blue Custom',          img: 'https://images.unsplash.com/photo-1600269452121-4f6c7c2e3c5a?q=80&w=600', badge: 'EXCLUSIVE', category: 'low-top',  isLimited: true,  isBestseller: false, tags: ['mall', 'exclusive'] },
  { id: 6,  name: 'VOLCANIC ASH',    price: 259, desc: 'Adidas Forum Low - Lava Custom',        img: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=600', badge: '🔥 HOT',    category: 'low-top',  isLimited: false, isBestseller: true,  tags: ['lokal', 'bestseller'] },
  { id: 7,  name: 'EMERALD CITY',    price: 239, desc: 'New Balance 550 - Green Custom',        img: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=600', badge: 'NEW',        category: 'low-top',  isLimited: false, isBestseller: false, tags: ['lokal', 'mall'] },
  { id: 8,  name: 'SUNSET BLVD',     price: 179, originalPrice: 229, desc: 'Vans Old Skool - Gradient Custom', img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600', badge: 'SALE',       category: 'low-top',  isLimited: false, isBestseller: false, tags: ['diskon', 'flashsale'] },
  { id: 9,  name: 'GOLDEN HOUR',     price: 199, desc: 'Converse Chuck 70 - Gold Accent',       img: 'https://images.unsplash.com/photo-1607522370275-f14206abe0d4?q=80&w=600', badge: 'NEW',        category: 'low-top',  isLimited: false, isBestseller: false, tags: ['mall', 'ongkir'] },
  { id: 10, name: 'STEALTH SHADOW',  price: 279, desc: 'Nike Dunk High - All Black Custom',     img: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=600', badge: 'EXCLUSIVE', category: 'high-top', isLimited: true,  isBestseller: true,  tags: ['mall', 'exclusive', 'bestseller'] },
  { id: 11, name: 'TROPICAL PUNCH',  price: 159, originalPrice: 199, desc: 'Adidas Superstar - Tropical Custom', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600', badge: 'SALE',       category: 'low-top',  isLimited: false, isBestseller: false, tags: ['diskon', 'flashsale', 'ongkir'] },
  { id: 12, name: 'SILVER LINING',   price: 349, desc: 'Jordan 4 Retro - Silver Custom',        img: 'https://images.unsplash.com/photo-1600185365483-26f7a4cc7519?q=80&w=600', badge: '⭐ BEST',   category: 'high-top', isLimited: true,  isBestseller: true,  tags: ['mall', 'limited', 'bestseller'] },
];

// Simpan ke localStorage agar halaman lain bisa akses
localStorage.setItem('kickzProducts', JSON.stringify(KICKZ_PRODUCTS));

/* ============================================================
   UTILITY
   ============================================================ */
function showToast(msg, dur = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), dur);
}

function formatRp(amount) {
  return 'Rp' + amount.toLocaleString('id');
}

/* ============================================================
   CART HELPERS
   ============================================================ */
function getCart()  { return JSON.parse(localStorage.getItem('kickzCart')) || []; }
function saveCart(cart) { localStorage.setItem('kickzCart', JSON.stringify(cart)); }

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  if (!badge) return;
  const total = getCart().reduce((s, i) => s + i.qty, 0);
  badge.textContent = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function calculateTotal(cart) {
  return cart.reduce((s, i) => s + (i.price * i.qty), 0);
}

function addToCartGlobal(product) {
  let cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  updateCartBadge();
  if (typeof renderCart === 'function') renderCart();
  showToast(`🛒 ${product.name} ditambahkan!`);
}

/* ============================================================
   INDEX PAGE LOGIC
   ============================================================ */
function initIndexPage() {
  if (!document.getElementById('productGrid')) return;

  let cart = getCart();
  let currentUser = JSON.parse(localStorage.getItem('kickzUser'));
  let searchHistory = JSON.parse(localStorage.getItem('kickzSearchHistory')) || [];
  let currentDetailProduct = null;

  const products = KICKZ_PRODUCTS;

  const productGrid          = document.getElementById('productGrid');
  const cartBadge            = document.getElementById('cartBadge');
  const cartModal            = document.getElementById('cartModal');
  const cartItemsContainer   = document.getElementById('cartItemsContainer');
  const cartTotal            = document.getElementById('cartTotal');
  const signInBtn            = document.getElementById('signInBtn');
  const userGreeting         = document.getElementById('userGreeting');
  const signInModal          = document.getElementById('signInModal');
  const paymentModal         = document.getElementById('paymentModal');
  const successModal         = document.getElementById('successModal');
  const paymentAmount        = document.getElementById('paymentAmount');
  const productDetailModal   = document.getElementById('productDetailModal');
  const notifDropdown        = document.getElementById('notifDropdown');
  const notifBell            = document.getElementById('notifBell');

  if (currentUser) {
    if (signInBtn) signInBtn.style.display = 'none';
    if (userGreeting) {
      userGreeting.textContent = `Halo, ${currentUser.name.split(' ')[0]}!`;
      userGreeting.classList.remove('hidden');
    }
  }

  function _saveCart() { saveCart(cart); }
  function _updateBadge() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    if (cartBadge) { cartBadge.textContent = total; cartBadge.style.display = total > 0 ? 'flex' : 'none'; }
  }
  function _calcTotal() { return cart.reduce((s, i) => s + (i.price * i.qty), 0); }

  function renderCart() {
    if (!cartItemsContainer) return;
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="text-[#94A3B8] text-center py-8">Keranjang kamu kosong.</p>';
      if (cartTotal) cartTotal.textContent = 'Rp0';
      return;
    }
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">${formatRp(item.price * 15000)}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="window._updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="window._updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-btn" onclick="window._removeItem(${item.id})"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
    if (cartTotal) cartTotal.textContent = formatRp(_calcTotal() * 15000);
  }

  window._updateQty = (id, ch) => {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += ch;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    _saveCart(); _updateBadge(); renderCart();
  };

  window._removeItem = (id) => {
    cart = cart.filter(i => i.id !== id);
    _saveCart(); _updateBadge(); renderCart();
    showToast('Produk dihapus dari keranjang.');
  };

  function addToCart(product) {
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    _saveCart(); _updateBadge(); renderCart();
    showToast(`🛒 ${product.name} ditambahkan!`);
  }

  window.addToCartFromDetail = () => {
    if (currentDetailProduct) { addToCart(currentDetailProduct); productDetailModal.classList.remove('active'); }
  };

  window.buyNowFromDetail = () => {
    if (!currentDetailProduct) return;
    if (!currentUser) { signInModal.classList.add('active'); productDetailModal.classList.remove('active'); showToast('Silakan Sign In dulu.'); return; }
    localStorage.setItem('kickzBuyNow', JSON.stringify(currentDetailProduct));
    productDetailModal.classList.remove('active');
    window.location.href = 'payment.html';
  };

  function openProductDetail(product) {
    currentDetailProduct = product;
    document.getElementById('detailProductImg').src = product.img;
    document.getElementById('detailProductName').textContent = product.name;
    document.getElementById('detailProductDesc').textContent = product.desc;
    document.getElementById('detailProductPrice').textContent = formatRp(product.price * 15000);
    const origPriceEl = document.getElementById('detailOriginalPrice');
    if (product.originalPrice) {
      origPriceEl.textContent = formatRp(product.originalPrice * 15000);
      origPriceEl.style.display = 'inline';
    } else {
      origPriceEl.style.display = 'none';
    }
    productDetailModal.classList.add('active');
  }

  window.openProductDetail = openProductDetail;

  function renderProducts(filter = 'all') {
    if (!productGrid) return;
    let filtered = products;
    if (filter === 'high-top')   filtered = products.filter(p => p.category === 'high-top');
    else if (filter === 'low-top')    filtered = products.filter(p => p.category === 'low-top');
    else if (filter === 'limited')    filtered = products.filter(p => p.isLimited);
    else if (filter === 'bestseller') filtered = products.filter(p => p.isBestseller);

    productGrid.innerHTML = filtered.map(p => `
      <div class="product-card bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#3B82F6] cursor-pointer group shadow-sm" onclick="openProductDetail(KICKZ_PRODUCTS.find(pr => pr.id === ${p.id}))">
        <div class="relative aspect-square overflow-hidden">
          <div class="absolute top-4 left-4 bg-[#3B82F6] text-white px-3 py-1 rounded-full text-xs font-bold z-10">${p.badge}</div>
          <img src="${p.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
          <div class="absolute inset-0 bg-[#0F172A]/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button class="bg-[#3B82F6] text-white border-none px-6 py-3 rounded-full font-semibold cursor-pointer hover:bg-[#2563EB] transition-all flex items-center gap-2" onclick="event.stopPropagation(); addToCart(KICKZ_PRODUCTS.find(pr => pr.id === ${p.id}))"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-[#0F172A]">${p.name}</h3>
          <p class="text-[#64748B] text-sm mt-1">${p.desc}</p>
          <div class="flex justify-between items-center mt-3">
            <div>
              <span class="text-2xl font-bold text-[#3B82F6]">${formatRp(p.price * 15000)}</span>
              ${p.originalPrice ? `<span class="text-sm text-[#94A3B8] line-through ml-2">${formatRp(p.originalPrice * 15000)}</span>` : ''}
            </div>
            <button class="w-11 h-11 bg-[#3B82F6] rounded-full text-white text-lg hover:bg-[#2563EB] transition-all flex items-center justify-center" onclick="event.stopPropagation(); addToCart(KICKZ_PRODUCTS.find(pr => pr.id === ${p.id}))"><i class="fas fa-plus"></i></button>
          </div>
        </div>
      </div>
    `).join('');

    // expose addToCart for inline onclick
    window.addToCart = addToCart;
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-[#3B82F6]', 'text-white', 'border-[#3B82F6]');
        b.classList.add('bg-transparent', 'text-[#64748B]', 'border-[#CBD5E1]');
      });
      this.classList.add('bg-[#3B82F6]', 'text-white', 'border-[#3B82F6]');
      this.classList.remove('bg-transparent', 'text-[#64748B]', 'border-[#CBD5E1]');
      renderProducts(this.dataset.filter);
    });
  });

  // Sign In
  signInBtn?.addEventListener('click', () => signInModal.classList.add('active'));
  document.getElementById('closeSignIn')?.addEventListener('click', () => signInModal.classList.remove('active'));
  document.getElementById('submitSignIn')?.addEventListener('click', () => {
    const name  = document.getElementById('signInName').value.trim();
    const email = document.getElementById('signInEmail').value.trim();
    if (!name || !email || !email.includes('@')) return showToast('❌ Data tidak valid.');
    currentUser = { name, email };
    localStorage.setItem('kickzUser', JSON.stringify(currentUser));
    signInModal.classList.remove('active');
    if (signInBtn) signInBtn.style.display = 'none';
    if (userGreeting) { userGreeting.textContent = `Halo, ${name.split(' ')[0]}!`; userGreeting.classList.remove('hidden'); }
    showToast(`✅ Selamat datang, ${name}!`);
    document.getElementById('signInName').value = '';
    document.getElementById('signInEmail').value = '';
  });

  // Notification
  notifBell?.addEventListener('click', e => {
    e.stopPropagation();
    notifDropdown.classList.toggle('active');
    if (notifDropdown.classList.contains('active')) {
      const badge = document.getElementById('notifCount');
      if (badge) badge.style.display = 'none';
    }
  });
  document.addEventListener('click', e => {
    if (notifDropdown && !notifDropdown.contains(e.target) && e.target !== notifBell) {
      notifDropdown.classList.remove('active');
    }
  });

  // Search
  const searchModal     = document.getElementById('searchModal');
  const searchIconBtn   = document.getElementById('searchIconBtn');
  const closeSearch     = document.getElementById('closeSearch');
  const searchInput     = document.getElementById('searchInput');
  const clearSearchBtn  = document.getElementById('clearSearchBtn');
  const searchHistoryDiv = document.getElementById('searchHistory');
  const searchResultsDiv = document.getElementById('searchResults');

  function renderSearchHistory() {
    if (!searchHistoryDiv) return;
    if (searchHistory.length === 0) {
      searchHistoryDiv.innerHTML = '<p class="text-[#94A3B8] text-sm">Belum ada riwayat pencarian</p>';
      return;
    }
    searchHistoryDiv.innerHTML = searchHistory.map((term, index) => `
      <div class="search-history-item" onclick="performSearch('${term}')">
        <i class="fas fa-history text-[#94A3B8]"></i>
        <span class="text-[#334155]">${term}</span>
        <button class="ml-auto text-[#94A3B8] hover:text-red-500" onclick="event.stopPropagation(); deleteHistory(${index})"><i class="fas fa-times"></i></button>
      </div>
    `).join('');
  }

  window.deleteHistory = (index) => {
    searchHistory.splice(index, 1);
    localStorage.setItem('kickzSearchHistory', JSON.stringify(searchHistory));
    renderSearchHistory();
  };

  window.performSearch = (term) => {
    if (searchInput) searchInput.value = term;
    if (clearSearchBtn) clearSearchBtn.style.display = 'block';
    if (!searchHistory.includes(term)) {
      searchHistory.unshift(term);
      if (searchHistory.length > 5) searchHistory.pop();
      localStorage.setItem('kickzSearchHistory', JSON.stringify(searchHistory));
      renderSearchHistory();
    }
    const results = products.filter(p => p.name.toLowerCase().includes(term.toLowerCase()));
    if (!searchResultsDiv) return;
    if (results.length === 0) {
      searchResultsDiv.innerHTML = '<p class="text-[#94A3B8] text-sm">Produk tidak ditemukan</p>';
    } else {
      searchResultsDiv.innerHTML = results.map(p => `
        <div class="flex items-center gap-3 p-2 hover:bg-[#F1F5F9] rounded-xl cursor-pointer" onclick="openProductDetailFromSearch(${p.id})">
          <img src="${p.img}" class="w-12 h-12 rounded-lg object-cover">
          <div>
            <p class="text-[#0F172A] font-semibold text-sm">${p.name}</p>
            <p class="text-[#3B82F6] text-xs">${formatRp(p.price * 15000)}</p>
          </div>
        </div>
      `).join('');
    }
  };

  window.openProductDetailFromSearch = (id) => {
    const product = products.find(p => p.id === id);
    if (product) { searchModal.classList.remove('active'); openProductDetail(product); }
  };

  searchIconBtn?.addEventListener('click', () => { searchModal.classList.add('active'); renderSearchHistory(); searchInput?.focus(); });
  closeSearch?.addEventListener('click', () => searchModal.classList.remove('active'));
  searchInput?.addEventListener('input', () => {
    if (clearSearchBtn) clearSearchBtn.style.display = searchInput.value ? 'block' : 'none';
    if (searchInput.value) performSearch(searchInput.value);
    else if (searchResultsDiv) searchResultsDiv.innerHTML = '<p class="text-[#94A3B8] text-sm">Ketik untuk mencari...</p>';
  });
  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    if (clearSearchBtn) clearSearchBtn.style.display = 'none';
    if (searchResultsDiv) searchResultsDiv.innerHTML = '<p class="text-[#94A3B8] text-sm">Ketik untuk mencari...</p>';
  });

  // Cart modal
  document.getElementById('cartIconBtn')?.addEventListener('click', () => { renderCart(); cartModal.classList.add('active'); });
  document.getElementById('closeCart')?.addEventListener('click', () => cartModal.classList.remove('active'));
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) return showToast('Keranjang kosong.');
    if (!currentUser) { signInModal.classList.add('active'); return showToast('Silakan Sign In dulu.'); }
    cartModal.classList.remove('active');
    if (paymentAmount) paymentAmount.textContent = formatRp(_calcTotal() * 15000);
    const customNominal = document.getElementById('customNominal');
    if (customNominal) customNominal.value = _calcTotal() * 15000;
    paymentModal.classList.add('active');
  });

  // Payment modal
  document.getElementById('closePayment')?.addEventListener('click', () => paymentModal.classList.remove('active'));
  document.querySelectorAll('.nominal-btn').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.nominal-btn').forEach(x => {
      x.classList.remove('bg-[#3B82F6]', 'text-white');
      x.classList.add('bg-[#F1F5F9]', 'text-[#334155]');
    });
    b.classList.add('bg-[#3B82F6]', 'text-white');
    b.classList.remove('bg-[#F1F5F9]', 'text-[#334155]');
    if (b.dataset.nominal !== 'custom') {
      const el = document.getElementById('customNominal');
      if (el) el.value = b.dataset.nominal;
    }
  }));
  document.getElementById('payNowBtn')?.addEventListener('click', () => {
    const nominal = parseInt(document.getElementById('customNominal')?.value) || 0;
    const name    = document.getElementById('payerName')?.value.trim();
    const email   = document.getElementById('payerEmail')?.value.trim();
    const agree   = document.getElementById('agreeTerms')?.checked;
    if (!name || !email || !email.includes('@')) return showToast('❌ Isi nama & email valid.');
    if (nominal < 10000) return showToast('❌ Minimal Rp10.000');
    if (!agree) return showToast('❌ Centang persetujuan.');
    paymentModal.classList.remove('active');
    successModal.classList.add('active');
    showToast('✅ Pembayaran sukses! Terima kasih.');
    cart = []; _saveCart(); _updateBadge(); renderCart();
    ['payerName', 'payerEmail', 'customNominal'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
    const agree2 = document.getElementById('agreeTerms');
    if (agree2) agree2.checked = false;
  });
  document.getElementById('closeSuccess')?.addEventListener('click', () => successModal.classList.remove('active'));
  document.getElementById('closeProductDetail')?.addEventListener('click', () => productDetailModal.classList.remove('active'));

  // Video modal
  document.getElementById('watchVideoBtn')?.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('videoModal').classList.add('active');
    document.getElementById('videoPlayer')?.play().catch(() => {});
  });
  document.getElementById('closeVideoModal')?.addEventListener('click', () => {
    document.getElementById('videoModal').classList.remove('active');
    const vid = document.getElementById('videoPlayer');
    if (vid) { vid.pause(); vid.currentTime = 0; }
  });

  // Close modals on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(o => o.addEventListener('click', e => {
    if (e.target === o) o.classList.remove('active');
  }));

  // Category navigation
  window.goToCategory = (category) => {
    window.location.href = `category.html?cat=${encodeURIComponent(category)}`;
  };

  // Newsletter
  document.querySelector('.newsletter-form')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    if (email && email.includes('@')) {
      showToast('🎉 Terima kasih sudah berlangganan!');
      this.querySelector('input').value = '';
    } else {
      showToast('❌ Masukkan email yang valid.');
    }
  });

  renderProducts();
  _updateBadge();
  renderCart();
}

/* ============================================================
   COLLECTION PAGE LOGIC
   ============================================================ */
function initCollectionPage() {
  const productGrid = document.getElementById('productGrid');
  if (!productGrid || document.getElementById('categoryProducts')) return;

  const products = KICKZ_PRODUCTS;

  function renderProducts(filter = 'all') {
    let filtered = products;
    if (filter === 'high-top') filtered = products.filter(p => p.category === 'high-top');
    else if (filter === 'low-top') filtered = products.filter(p => p.category === 'low-top');

    productGrid.innerHTML = filtered.map(p => `
      <div class="product-card bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#3B82F6] cursor-pointer group shadow-sm">
        <div class="relative aspect-square overflow-hidden">
          <div class="absolute top-4 left-4 bg-[#3B82F6] text-white px-3 py-1 rounded-full text-xs font-bold z-10">${p.badge}</div>
          <img src="${p.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
        </div>
        <div class="p-6">
          <h3 class="text-lg font-bold text-[#0F172A]">${p.name}</h3>
          <p class="text-[#64748B] text-sm mt-1">${p.desc}</p>
          <div class="flex justify-between items-center mt-4">
            <span class="text-xl font-bold text-[#3B82F6]">${formatRp(p.price * 15000)}</span>
            <button class="w-10 h-10 bg-[#3B82F6] rounded-full text-white hover:bg-[#2563EB] transition-all" onclick="addToCartPage(${p.id})">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  window.addToCartPage = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;
    addToCartGlobal(product);
    showToast(`${product.name} ditambahkan ke keranjang! ✅`);
  };

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-[#3B82F6]', 'text-white');
        b.classList.add('bg-transparent', 'border', 'border-[#CBD5E1]', 'text-[#64748B]');
      });
      this.classList.add('bg-[#3B82F6]', 'text-white');
      this.classList.remove('bg-transparent', 'border', 'border-[#CBD5E1]', 'text-[#64748B]');
      renderProducts(this.dataset.filter);
    });
  });

  renderProducts();
}

/* ============================================================
   CATEGORY PAGE LOGIC
   ============================================================ */
function initCategoryPage() {
  const categoryProductsEl = document.getElementById('categoryProducts');
  if (!categoryProductsEl) return;

  const params       = new URLSearchParams(window.location.search);
  const categoryName = params.get('cat') || 'Semua Kategori';
  const products     = KICKZ_PRODUCTS;

  function getProductsByCategory(cat) {
    const catLower = cat.toLowerCase();
    switch (catLower) {
      case 'shopee pilih lokal':    return products.filter(p => p.tags.includes('lokal'));
      case 'shopee mall':           return products.filter(p => p.tags.includes('mall'));
      case 'pulsa & tagihan':       return products.filter(p => p.price <= 200);
      case 'flash sale':            return products.filter(p => p.tags.includes('flashsale') || p.tags.includes('diskon'));
      case 'supermarket':           return products.filter(p => p.price <= 250);
      case 'dikelola shopee':       return products.filter(p => p.tags.includes('mall') && p.tags.includes('lokal'));
      case 'fitcheck diskon 25%':   return products.filter(p => p.originalPrice);
      case 'gratis ongkir':         return products.filter(p => p.tags.includes('ongkir') || p.price >= 200);
      case 'shopee barokah':        return products.filter(p => p.tags.includes('lokal') && !p.tags.includes('limited'));
      case 'semua promo':           return [...products];
      default:                      return products.filter(p => p.name.toLowerCase().includes(catLower) || p.desc.toLowerCase().includes(catLower));
    }
  }

  const filteredProducts = getProductsByCategory(categoryName);

  const iconMap = {
    'shopee pilih lokal': 'fa-store',
    'shopee mall':        'fa-crown',
    'pulsa & tagihan':    'fa-ticket-alt',
    'flash sale':         'fa-bolt',
    'supermarket':        'fa-shopping-cart',
    'dikelola shopee':    'fa-shield-alt',
    'fitcheck diskon 25%':'fa-tshirt',
    'gratis ongkir':      'fa-truck',
    'shopee barokah':     'fa-moon',
    'semua promo':        'fa-tags'
  };
  const icon = iconMap[categoryName.toLowerCase()] || 'fa-folder';

  const headerDiv = document.getElementById('categoryHeader');
  if (headerDiv) {
    headerDiv.innerHTML = `
      <div class="flex items-center gap-4 mb-4">
        <div class="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
          <i class="fas ${icon} text-3xl text-[#3B82F6]"></i>
        </div>
        <div>
          <h1 class="text-3xl font-bold text-[#0F172A]">${categoryName}</h1>
          <p class="text-[#64748B]">${filteredProducts.length} produk ditemukan</p>
        </div>
      </div>
      ${categoryName.toLowerCase() === 'flash sale' ? `
        <div class="bg-gradient-to-r from-blue-50 to-white p-4 rounded-xl border border-blue-200 mb-6">
          <div class="flex items-center gap-3">
            <i class="fas fa-clock text-[#3B82F6] text-2xl"></i>
            <div>
              <p class="font-bold text-[#0F172A]">⚡ Flash Sale Sedang Berlangsung!</p>
              <p class="text-sm text-[#475569]">Berakhir dalam: <span id="countdown" class="text-[#3B82F6] font-bold">02:15:30</span></p>
            </div>
          </div>
        </div>
      ` : ''}
      ${categoryName.toLowerCase() === 'gratis ongkir' ? `
        <div class="bg-gradient-to-r from-sky-50 to-white p-4 rounded-xl border border-sky-200 mb-6">
          <div class="flex items-center gap-3">
            <i class="fas fa-truck text-sky-500 text-2xl"></i>
            <div>
              <p class="font-bold text-[#0F172A]">🚚 Gratis Ongkir!</p>
              <p class="text-sm text-[#475569]">Untuk pembelian di atas Rp200.000</p>
            </div>
          </div>
        </div>
      ` : ''}
    `;
  }

  const emptyState = document.getElementById('emptyState');
  if (filteredProducts.length === 0) {
    categoryProductsEl.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
  } else {
    if (emptyState) emptyState.classList.add('hidden');
    categoryProductsEl.innerHTML = filteredProducts.map(p => `
      <div class="product-card bg-white rounded-2xl overflow-hidden border border-[#E2E8F0] hover:border-[#3B82F6] cursor-pointer group shadow-sm">
        <div class="relative aspect-square overflow-hidden">
          <div class="absolute top-4 left-4 bg-[#3B82F6] text-white px-3 py-1 rounded-full text-xs font-bold z-10">${p.badge}</div>
          <img src="${p.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
        </div>
        <div class="p-6">
          <h3 class="text-lg font-bold text-[#0F172A]">${p.name}</h3>
          <p class="text-[#64748B] text-sm mt-1">${p.desc}</p>
          <div class="flex justify-between items-center mt-4">
            <div>
              <span class="text-xl font-bold text-[#3B82F6]">${formatRp(p.price * 15000)}</span>
              ${p.originalPrice ? `<span class="text-sm text-[#94A3B8] line-through ml-2">${formatRp(p.originalPrice * 15000)}</span>` : ''}
            </div>
            <button class="w-10 h-10 bg-[#3B82F6] rounded-full text-white hover:bg-[#2563EB] transition-all flex items-center justify-center" onclick="addToCartCat(${p.id})">
              <i class="fas fa-plus"></i>
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  window.addToCartCat = (id) => {
    const product = products.find(p => p.id === id);
    if (!product) return;
    addToCartGlobal(product);
    alert(`${product.name} ditambahkan ke keranjang! ✅`);
  };

  // Flash sale countdown
  if (categoryName.toLowerCase() === 'flash sale') {
    let time = 2 * 3600 + 15 * 60 + 30;
    setInterval(() => {
      const h = Math.floor(time / 3600);
      const m = Math.floor((time % 3600) / 60);
      const s = time % 60;
      const el = document.getElementById('countdown');
      if (el) el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      if (time > 0) time--;
    }, 1000);
  }
}

/* ============================================================
   PAYMENT / CART PAGE LOGIC
   ============================================================ */
function initPaymentPage() {
  const summaryDiv = document.getElementById('productSummary');
  if (!summaryDiv) return;

  const buyNowProduct = JSON.parse(localStorage.getItem('kickzBuyNow'));
  const cart          = JSON.parse(localStorage.getItem('kickzCart')) || [];

  let totalAmount = 0;
  let productList = [];

  if (buyNowProduct) {
    productList = [buyNowProduct];
    totalAmount = buyNowProduct.price * 15000;
    localStorage.removeItem('kickzBuyNow');
  } else if (cart.length > 0) {
    productList = cart;
    totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty * 15000), 0);
  }

  if (productList.length > 0) {
    summaryDiv.innerHTML = `
      <h3 class="font-bold text-lg mb-4 text-[#0F172A]">Ringkasan Pesanan</h3>
      ${productList.map(item => `
        <div class="flex justify-between items-center py-3 border-b border-[#F1F5F9]">
          <div class="flex items-center gap-3">
            <img src="${item.img}" class="w-12 h-12 rounded-lg object-cover">
            <div>
              <p class="font-semibold text-[#0F172A]">${item.name}</p>
              <p class="text-sm text-[#64748B]">${item.qty || 1}x</p>
            </div>
          </div>
          <span class="font-bold text-[#0F172A]">${formatRp((item.price * 15000) * (item.qty || 1))}</span>
        </div>
      `).join('')}
      <div class="flex justify-between items-center pt-4 mt-2">
        <span class="text-lg font-bold text-[#0F172A]">Total</span>
        <span class="text-2xl font-bold text-[#3B82F6]">${formatRp(totalAmount)}</span>
      </div>
    `;
  } else {
    summaryDiv.innerHTML = '<p class="text-[#64748B] text-center py-4">Tidak ada produk untuk dibayar.</p>';
  }

  window.processPayment = () => {
    const name    = document.getElementById('payerName')?.value.trim();
    const email   = document.getElementById('payerEmail')?.value.trim();
    const address = document.getElementById('shippingAddress')?.value.trim();

    if (!name)                           { alert('Mohon isi nama lengkap Anda'); return; }
    if (!email || !email.includes('@'))  { alert('Mohon isi email yang valid'); return; }
    if (!address)                        { alert('Mohon isi alamat pengiriman'); return; }

    const overlay = document.getElementById('successOverlay');
    if (overlay) overlay.classList.remove('hidden');

    localStorage.removeItem('kickzCart');
    localStorage.removeItem('kickzBuyNow');

    if (document.getElementById('payerName'))      document.getElementById('payerName').value = '';
    if (document.getElementById('payerEmail'))     document.getElementById('payerEmail').value = '';
    if (document.getElementById('shippingAddress'))document.getElementById('shippingAddress').value = '';
  };
}

/* ============================================================
   AUTO-INIT — runs the right logic based on what's in the DOM
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initIndexPage();
  initCollectionPage();
  initCategoryPage();
  initPaymentPage();
  updateCartBadge();
});

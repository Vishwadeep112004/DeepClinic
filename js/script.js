// =====================================================
// D-Ncol Spray Website - Interactive Functions
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close mobile menu when a link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (hamburger) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });

  // Set active nav link based on current page
  setActiveNavLink();

  // Form submission handlers
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactFormSubmit);
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLoginFormSubmit);
  }

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegisterFormSubmit);
  }
});

// Set active nav link based on current page
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Contact form submission
function handleContactFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !message) {
    showMessage('Please fill in all fields', false);
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('Please enter a valid email address', false);
    return;
  }

  // Simulate form submission
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    showMessage('Thank you for reaching out! We\'ll get back to you soon.', true);
    e.target.reset();
    btn.textContent = originalText;
    btn.disabled = false;
  }, 1500);
}

// Login form submission
function handleLoginFormSubmit(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showMessage('Please fill in all fields', false);
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('Please enter a valid email address', false);
    return;
  }

  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Logging in...';
  btn.disabled = true;

  setTimeout(() => {
    showMessage('Welcome back! You have been logged in successfully.', true);
    setTimeout(() => {
      // In a real application, redirect to dashboard
      // window.location.href = 'dashboard.html';
    }, 1500);
    btn.textContent = originalText;
    btn.disabled = false;
  }, 1500);
}

// Register form submission
function handleRegisterFormSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (!name || !email || !password || !confirmPassword) {
    showMessage('Please fill in all fields', false);
    return;
  }

  if (!isValidEmail(email)) {
    showMessage('Please enter a valid email address', false);
    return;
  }

  if (password.length < 6) {
    showMessage('Password must be at least 6 characters long', false);
    return;
  }

  if (password !== confirmPassword) {
    showMessage('Passwords do not match', false);
    return;
  }

  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Creating account...';
  btn.disabled = true;

  setTimeout(() => {
    showMessage('Account created successfully! Please log in with your credentials.', true);
    setTimeout(() => {
      // Show login form
      document.getElementById('registerForm').style.display = 'none';
      document.getElementById('loginForm').style.display = 'block';
    }, 1500);
    btn.textContent = originalText;
    btn.disabled = false;
  }, 1500);
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Show message function
function showMessage(message, isSuccess) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `success-message ${isSuccess ? 'show' : ''}`;
  messageDiv.style.backgroundColor = isSuccess ? '#e8f5e9' : '#ffebee';
  messageDiv.style.color = isSuccess ? '#2e7d32' : '#c62828';
  messageDiv.style.borderLeftColor = isSuccess ? '#4CAF50' : '#f44336';
  messageDiv.textContent = message;

  const formContainer = document.querySelector('.form-container') || document.querySelector('form');
  if (formContainer) {
    formContainer.insertBefore(messageDiv, formContainer.firstChild);
    setTimeout(() => {
      messageDiv.remove();
    }, 5000);
  }
}

// Toggle between login and register forms
function toggleAuthForm() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm.style.display === 'none') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  }
}

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Add to cart functionality (demo)
function addToCart() {
  const btn = event.target;
  const originalText = btn.textContent;
  btn.textContent = '✓ Added to Cart';
  btn.style.backgroundColor = 'var(--secondary-green)';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.backgroundColor = '';
  }, 2000);
}

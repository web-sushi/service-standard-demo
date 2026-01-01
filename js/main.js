// Navigation and Modal functionality
document.addEventListener('DOMContentLoaded', function() {
  // Hamburger menu functionality
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks');
  const navLinksItems = document.querySelectorAll('.nav-link');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    navLinksItems.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Set active page based on current URL
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinksItems.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Back to top button functionality
  const backToTopBtn = document.querySelector('.back-to-top');
  
  if (backToTopBtn) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    // Scroll to top when button is clicked
    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Modal functionality
  const modalOverlay = document.getElementById('quoteModal');
  const openModalButtons = document.querySelectorAll('.open-quote-modal');
  const closeModalButton = document.querySelector('.modal-close');
  const modalForm = document.getElementById('quoteModalForm');

  // Open modal
  openModalButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      if (modalOverlay) {
        // Pre-select service type if data-service attribute exists
        const serviceType = button.getAttribute('data-service');
        const serviceSelect = document.getElementById('modal-service');
        if (serviceType && serviceSelect) {
          serviceSelect.value = serviceType;
        }
        
        // Reset modal to show form (in case it was showing success state)
        const modalFormContainer = document.getElementById('modalFormContainer');
        const modalSuccessState = document.getElementById('modalSuccessState');
        if (modalFormContainer && modalSuccessState) {
          modalFormContainer.style.display = 'block';
          modalFormContainer.style.opacity = '1';
          modalFormContainer.style.transform = 'scale(1)';
          modalSuccessState.style.display = 'none';
          modalSuccessState.classList.remove('active');
        }
        
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  // Close modal
  if (closeModalButton) {
    closeModalButton.addEventListener('click', function() {
      if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Close modal when clicking overlay
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Modal form validation and success state
  const modalFormContainer = document.getElementById('modalFormContainer');
  const modalSuccessState = document.getElementById('modalSuccessState');

  if (modalForm) {
    const modalNameInput = document.getElementById('modal-name');
    const modalEmailInput = document.getElementById('modal-email');
    const modalMessageInput = document.getElementById('modal-message');
    
    const modalNameError = document.getElementById('modal-name-error');
    const modalEmailError = document.getElementById('modal-email-error');
    const modalMessageError = document.getElementById('modal-message-error');
    
    const modalNameSuccess = document.getElementById('modal-name-success');
    const modalEmailSuccess = document.getElementById('modal-email-success');

    const isValidEmail = (email) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateModalField = (input, errorElement, successElement) => {
      let isValid = true;
      if (input.hasAttribute('required') && input.value.trim() === '') {
        errorElement.textContent = 'This field is required.';
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (successElement) successElement.style.display = 'none';
        isValid = false;
      } else if (input.type === 'email' && !isValidEmail(input.value.trim())) {
        errorElement.textContent = 'Please enter a valid email address.';
        input.classList.add('invalid');
        input.classList.remove('valid');
        if (successElement) successElement.style.display = 'none';
        isValid = false;
      } else {
        errorElement.textContent = '';
        input.classList.remove('invalid');
        input.classList.add('valid');
        if (successElement) successElement.style.display = 'block';
      }
      return isValid;
    };

    // Add event listeners for real-time validation
    if (modalNameInput) {
      modalNameInput.addEventListener('input', () => validateModalField(modalNameInput, modalNameError, modalNameSuccess));
      modalNameInput.addEventListener('blur', () => validateModalField(modalNameInput, modalNameError, modalNameSuccess));
    }
    
    if (modalEmailInput) {
      modalEmailInput.addEventListener('input', () => validateModalField(modalEmailInput, modalEmailError, modalEmailSuccess));
      modalEmailInput.addEventListener('blur', () => validateModalField(modalEmailInput, modalEmailError, modalEmailSuccess));
    }
    
    if (modalMessageInput) {
      modalMessageInput.addEventListener('input', () => validateModalField(modalMessageInput, modalMessageError, null));
      modalMessageInput.addEventListener('blur', () => validateModalField(modalMessageInput, modalMessageError, null));
    }

    // Handle form submission
    modalForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const isNameValid = validateModalField(modalNameInput, modalNameError, modalNameSuccess);
      const isEmailValid = validateModalField(modalEmailInput, modalEmailError, modalEmailSuccess);
      const isMessageValid = validateModalField(modalMessageInput, modalMessageError, null);

      if (isNameValid && isEmailValid && isMessageValid) {
        // Show success state
        showModalSuccessState();
        modalForm.reset();
        // Clear validation states
        modalNameInput.classList.remove('valid');
        modalEmailInput.classList.remove('valid');
        if (modalNameSuccess) modalNameSuccess.style.display = 'none';
        if (modalEmailSuccess) modalEmailSuccess.style.display = 'none';
      } else {
        // Scroll to the first invalid field
        const firstInvalid = modalForm.querySelector('.invalid');
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });

    function showModalSuccessState() {
      if (modalFormContainer && modalSuccessState) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
          modalFormContainer.style.display = 'none';
          modalSuccessState.style.display = 'flex';
          modalSuccessState.classList.add('active');
        } else {
          modalFormContainer.style.opacity = '0';
          modalFormContainer.style.transform = 'scale(0.95)';
          
          setTimeout(function() {
            modalFormContainer.style.display = 'none';
            modalSuccessState.style.display = 'flex';
            modalSuccessState.classList.add('active');
          }, 200);
        }
      }
    }

    // Reset modal when closing
    function resetModal() {
      if (modalFormContainer && modalSuccessState) {
        modalFormContainer.style.display = 'block';
        modalFormContainer.style.opacity = '1';
        modalFormContainer.style.transform = 'scale(1)';
        modalSuccessState.style.display = 'none';
        modalSuccessState.classList.remove('active');
        modalForm.reset();
        // Clear all validation messages and classes
        if (modalNameError) modalNameError.textContent = '';
        if (modalEmailError) modalEmailError.textContent = '';
        if (modalMessageError) modalMessageError.textContent = '';
        if (modalNameSuccess) modalNameSuccess.style.display = 'none';
        if (modalEmailSuccess) modalEmailSuccess.style.display = 'none';
        if (modalNameInput) modalNameInput.classList.remove('invalid', 'valid');
        if (modalEmailInput) modalEmailInput.classList.remove('invalid', 'valid');
        if (modalMessageInput) modalMessageInput.classList.remove('invalid', 'valid');
      }
    }

    // Update close modal handlers to reset form
    if (closeModalButton) {
      const originalCloseHandler = closeModalButton.onclick;
      closeModalButton.addEventListener('click', function() {
        resetModal();
        if (modalOverlay) {
          modalOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }

    // Reset when clicking overlay
    if (modalOverlay) {
      modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
          resetModal();
          modalOverlay.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }

    // Reset on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        resetModal();
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  // Contact form validation and submission
  const contactForm = document.getElementById('contactForm');
  const contactFormContainer = document.getElementById('contactFormContainer');
  const contactSuccessState = document.getElementById('contactSuccessState');
  const contactFormCard = document.getElementById('contactFormCard');

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const nameSuccess = document.getElementById('name-success');
    const emailSuccess = document.getElementById('email-success');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validation functions
    function validateName() {
      const value = nameInput.value.trim();
      if (value === '') {
        showError(nameInput, nameError, nameSuccess, 'Name is required');
        return false;
      } else {
        showSuccess(nameInput, nameError, nameSuccess);
        return true;
      }
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (value === '') {
        showError(emailInput, emailError, emailSuccess, 'Email is required');
        return false;
      } else if (!emailRegex.test(value)) {
        showError(emailInput, emailError, emailSuccess, 'Please enter a valid email address');
        return false;
      } else {
        showSuccess(emailInput, emailError, emailSuccess);
        return true;
      }
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (value === '') {
        showError(messageInput, messageError, null, 'Please describe your needs');
        return false;
      } else {
        if (messageError) {
          messageError.textContent = '';
          messageInput.classList.remove('error');
        }
        return true;
      }
    }

    function showError(input, errorEl, successEl, message) {
      input.classList.add('error');
      input.classList.remove('valid');
      if (errorEl) {
        errorEl.textContent = message;
      }
      if (successEl) {
        successEl.style.display = 'none';
      }
    }

    function showSuccess(input, errorEl, successEl) {
      input.classList.remove('error');
      input.classList.add('valid');
      if (errorEl) {
        errorEl.textContent = '';
      }
      if (successEl) {
        successEl.style.display = 'flex';
      }
    }

    function clearValidation(input, errorEl, successEl) {
      input.classList.remove('error', 'valid');
      if (errorEl) {
        errorEl.textContent = '';
      }
      if (successEl) {
        successEl.style.display = 'none';
      }
    }

    // Real-time validation
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateName();
      }
    });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateEmail();
      }
    });

    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', function() {
      if (this.classList.contains('error')) {
        validateMessage();
      }
    });

    // Form submission
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
        // Here you would typically send the form data to a server
        // For now, show success state
        showSuccessState();
      } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
          firstError.focus();
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });

    function showSuccessState() {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
      if (prefersReducedMotion) {
        contactFormContainer.style.display = 'none';
        contactSuccessState.style.display = 'flex';
        contactSuccessState.classList.add('visible');
      } else {
        contactFormContainer.style.opacity = '0';
        contactFormContainer.style.transform = 'scale(0.95)';
        
        setTimeout(function() {
          contactFormContainer.style.display = 'none';
          contactSuccessState.style.display = 'flex';
          contactSuccessState.classList.add('visible');
        }, 200);
      }
    }
  }
});

console.log("Standard site loaded");

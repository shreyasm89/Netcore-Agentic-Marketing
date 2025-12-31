// Form Validation and Submission Handler
(function() {
  'use strict';

  // Validation rules
  const validators = {
    required: (value) => value.trim() !== '',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    workEmail: (value) => {
      // Check if email format is valid
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return false;

      // Extract domain from email
      const domain = value.split('@')[1].toLowerCase();

      // List of blocked personal email domains
      const blockedDomains = [
        'gmail.com', 'googlemail.com',
        'yahoo.com', 'yahoomail.com', 'ymail.com',
        'rediffmail.com', 'rediff.com',
        'hotmail.com', 'outlook.com', 'live.com',
        'aol.com', 'mail.com',
        'protonmail.com', 'proton.me',
        'icloud.com', 'me.com'
      ];

      // Check if domain is in blocked list
      if (blockedDomains.includes(domain)) return false;

      // Check for domains that are just numbers (e.g., user@123.com)
      const domainName = domain.split('.')[0];
      if (/^\d+$/.test(domainName)) return false;

      // Check for very short domains (likely invalid)
      if (domainName.length < 2) return false;

      return true;
    },
    phone: (value) => /^[\d\s\-\+\(\)]+$/.test(value) && value.length >= 10,
    indianMobile: (value) => {
      // Remove all spaces, hyphens, and parentheses
      const cleanNumber = value.replace(/[\s\-\(\)]/g, '');

      // Check if it's exactly 10 digits
      if (!/^\d{10}$/.test(cleanNumber)) return false;

      // Check if it starts with valid Indian mobile prefixes (6, 7, 8, 9)
      if (!/^[6-9]/.test(cleanNumber)) return false;

      return true;
    },
    minLength: (value, min) => value.length >= min,
    maxLength: (value, max) => value.length <= max
  };

  // Error messages
  const errorMessages = {
    required: 'This field is required',
    email: 'Please enter a valid email address',
    workEmail: 'Please use your work email address (not Gmail, Yahoo, Rediffmail, etc.)',
    phone: 'Please enter a valid phone number',
    indianMobile: 'Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9',
    minLength: 'Minimum length is {min} characters',
    maxLength: 'Maximum length is {max} characters'
  };

  class FormValidator {
    constructor(form) {
      this.form = form;
      this.fields = [];
      this.init();
    }

    init() {
      // Get all form fields
      this.fields = Array.from(this.form.querySelectorAll('[data-validate]'));

      // Add event listeners
      this.fields.forEach(field => {
        field.addEventListener('blur', () => this.validateField(field));
        field.addEventListener('input', () => this.clearError(field));
      });

      // Form submission
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    validateField(field) {
      const rules = field.dataset.validate.split('|');
      const value = field.value;
      let isValid = true;
      let errorMessage = '';

      for (let rule of rules) {
        const [ruleName, ruleParam] = rule.split(':');

        if (validators[ruleName]) {
          if (!validators[ruleName](value, ruleParam)) {
            isValid = false;
            errorMessage = errorMessages[ruleName].replace(`{${ruleName}}`, ruleParam);
            break;
          }
        }
      }

      if (!isValid) {
        this.showError(field, errorMessage);
      } else {
        this.clearError(field);
      }

      return isValid;
    }

    showError(field, message) {
      const formGroup = field.closest('.form-group');
      if (!formGroup) return;

      field.classList.add('error');
      field.setAttribute('aria-invalid', 'true');

      let errorElement = formGroup.querySelector('.form-error');
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.setAttribute('role', 'alert');
        formGroup.appendChild(errorElement);
      }

      errorElement.textContent = message;
    }

    clearError(field) {
      const formGroup = field.closest('.form-group');
      if (!formGroup) return;

      field.classList.remove('error');
      field.removeAttribute('aria-invalid');

      const errorElement = formGroup.querySelector('.form-error');
      if (errorElement) {
        errorElement.remove();
      }
    }

    validateAll() {
      let isValid = true;

      this.fields.forEach(field => {
        if (!this.validateField(field)) {
          isValid = false;
        }
      });

      return isValid;
    }

    async handleSubmit(e) {
      e.preventDefault();

      if (!this.validateAll()) {
        // Focus first error field
        const firstError = this.form.querySelector('.error');
        if (firstError) {
          firstError.focus();
        }
        return;
      }

      // Get form data
      const formData = new FormData(this.form);
      const data = Object.fromEntries(formData.entries());

      // Show loading state
      const submitButton = this.form.querySelector('[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';

      try {
        // Simulate API call (replace with actual endpoint)
        await this.submitForm(data);

        // Success
        this.showSuccess();
        this.form.reset();
      } catch (error) {
        // Error handling
        this.showFormError('Something went wrong. Please try again.');
        console.error('Form submission error:', error);
      } finally {
        // Restore button state
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }

    async submitForm(data) {
      // Determine which form is being submitted
      const formId = this.form.id;
      const formType = formId === 'demo-form' ? 'demo' : 'newsletter';

      // Submit to Vercel serverless function (secure - token is hidden in environment variables)
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          formType,
          ...data
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Form submission error:', errorData);
        throw new Error(errorData.error || 'Form submission failed');
      }

      return response.json();
    }

    showSuccess() {
      const successMessage = document.createElement('div');
      successMessage.className = 'alert alert-success';
      successMessage.setAttribute('role', 'alert');
      successMessage.innerHTML = `
        <strong>Thank you!</strong> Your request has been submitted successfully.
        Our team will contact you within 24 hours.
      `;

      // Add success styles if not already in CSS
      if (!document.querySelector('#alert-styles')) {
        const style = document.createElement('style');
        style.id = 'alert-styles';
        style.textContent = `
          .alert {
            padding: 16px 20px;
            border-radius: 4px;
            margin-bottom: 20px;
            animation: slideDown 0.3s ease-out;
          }
          .alert-success {
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
          }
          .alert-error {
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
          }
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `;
        document.head.appendChild(style);
      }

      this.form.insertAdjacentElement('beforebegin', successMessage);

      // Remove after 5 seconds
      setTimeout(() => {
        successMessage.style.opacity = '0';
        successMessage.style.transition = 'opacity 0.3s ease-out';
        setTimeout(() => successMessage.remove(), 300);
      }, 5000);

      // Scroll to success message
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    showFormError(message) {
      const errorMessage = document.createElement('div');
      errorMessage.className = 'alert alert-error';
      errorMessage.setAttribute('role', 'alert');
      errorMessage.innerHTML = `<strong>Error:</strong> ${message}`;

      this.form.insertAdjacentElement('beforebegin', errorMessage);

      setTimeout(() => {
        errorMessage.style.opacity = '0';
        errorMessage.style.transition = 'opacity 0.3s ease-out';
        setTimeout(() => errorMessage.remove(), 300);
      }, 5000);
    }
  }

  // Initialize forms when DOM is ready
  function initForms() {
    const forms = document.querySelectorAll('[data-form="validate"]');
    forms.forEach(form => new FormValidator(form));
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initForms);
  } else {
    initForms();
  }

  // Export for external use
  window.FormValidator = FormValidator;
})();

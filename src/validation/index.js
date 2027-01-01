import { translatePage } from '@/i18n/index.js';

import './validation.scss';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phonePattern = /^\+?[\d\s()-]{9,}$/;

const rules = {
  name: (value) => (value.length < 2 ? 'Enter at least 2 characters' : ''),
  firstName: (value) => (value.length < 2 ? 'Enter at least 2 characters' : ''),
  lastName: (value) => (value.length < 2 ? 'Enter at least 2 characters' : ''),
  email: (value) => (emailPattern.test(value) ? '' : 'Enter a valid email, like you@example.com'),
  phone: (value) => (value === '' || phonePattern.test(value) ? '' : 'Enter a valid phone number'),
  subject: (value) => (value.length < 3 ? 'Enter at least 3 characters' : ''),
  message: (value) => (value.length < 10 ? 'Enter at least 10 characters' : ''),
  password: (value) => (value.length < 8 ? 'Password must be at least 8 characters' : ''),
};

function showError(field, text) {
  let error = field.parentElement.querySelector('.Form_error');

  if (!error) {
    error = document.createElement('span');
    error.className = 'Form_error';
    field.after(error);
  }

  error.textContent = text;
    translatePage(error);
  field.setAttribute('aria-invalid', text !== '');
}

function validateField(field) {
  const value = field.name === 'password' ? field.value : field.value.trim();
  const text = rules[field.name](value);

  showError(field, text);
  return text === '';
}

function showSuccess(form, text) {
  let success = form.querySelector('.Form_success');

  if (!success) {
    success = document.createElement('p');
    success.className = 'Form_success';
    success.setAttribute('role', 'status');
    form.append(success);
  }

  success.textContent = text;
    translatePage(success);
}

function initForm(form) {
  const fields = [...form.querySelectorAll('input, textarea')];
  form.noValidate = true;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showSuccess(form, '');

    const invalidFields = fields.filter((field) => !validateField(field));

    if (invalidFields.length > 0) {
      invalidFields[0].focus();
      return;
    }

    form.reset();
    showSuccess(form, 'Thank you! The form is filled in correctly.');
  });

  form.addEventListener('input', (event) => {
    if (event.target.getAttribute('aria-invalid') === 'true') {
      validateField(event.target);
    }
  });
}

export function initValidation() {
  document.querySelectorAll('form').forEach(initForm);
}

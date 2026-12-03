/**
 * Shared validation and sanitization helpers for lead capture forms.
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^\+?[\d\s-]+$/;

/**
 * Strips alphabetic and invalid characters from phone input while preserving
 * digits, spaces, hyphens, and an optional leading '+'.
 */
export function sanitizePhoneInput(value) {
  const cleaned = String(value || '').replace(/[^\d+\s-]/g, '');
  // Keep '+' only if it is the very first character
  return cleaned.replace(/(?!^)\+/g, '');
}

/**
 * Validates common lead form fields and returns an errors object keyed by field name.
 */
export function validateLeadFields({ name, company, requireCompany = false, phone, email }) {
  const errors = {};

  const trimmedName = (name || '').trim();
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (requireCompany) {
    const trimmedCompany = (company || '').trim();
    if (trimmedCompany.length < 2) {
      errors.company = 'Please enter your company name (at least 2 characters).';
    }
  }

  const trimmedPhone = (phone || '').trim();
  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone || !PHONE_ALLOWED_CHARS_REGEX.test(trimmedPhone)) {
    errors.phone = 'Enter numbers only (no letters or special text).';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid mobile number (10 to 15 digits).';
  }

  const trimmedEmail = (email || '').trim();
  if (!trimmedEmail || trimmedEmail.includes('..') || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  return errors;
}

export interface ProfileFormValues {
  name: string;
  email: string;
  phone: string;
}

export interface ProfileValidationErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

export function validateEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  return PHONE_REGEX.test(phone.trim());
}

export function validateProfileForm(
  values: ProfileFormValues,
): ProfileValidationErrors {
  const errors: ProfileValidationErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  if (!validateEmail(values.email)) {
    errors.email = 'Enter a valid email address';
  }
  if (!validatePhone(values.phone)) {
    errors.phone = 'Enter a valid phone number';
  }

  return errors;
}

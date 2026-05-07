// ============================================================
// utils/validator.ts — Contact form validation
// ============================================================
import type { ContactForm, ValidationResult } from "./types";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

/**
 * Validate a single field value.
 */
export function validateField(
  field: keyof ContactForm,
  value: string,
): string | undefined {
  const trimmed = value.trim();

  switch (field) {
    case "name":
      if (!trimmed) return "Name is required.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      if (trimmed.length > 80) return "Name must be under 80 characters.";
      return undefined;

    case "email":
      if (!trimmed) return "Email address is required.";
      if (!EMAIL_REGEX.test(trimmed))
        return "Please enter a valid email address.";
      return undefined;

    case "subject":
      if (!trimmed) return "Subject is required.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
      if (trimmed.length > 120) return "Subject must be under 120 characters.";
      return undefined;

    case "message":
      if (!trimmed) return "Message is required.";
      if (trimmed.length < 20) return "Message must be at least 20 characters.";
      if (trimmed.length > 2000)
        return "Message must be under 2,000 characters.";
      return undefined;

    default:
      return undefined;
  }
}

/**
 * Validate the entire contact form.
 */
export function validateForm(data: ContactForm): ValidationResult {
  const errors: Partial<ContactForm> = {};

  (Object.keys(data) as (keyof ContactForm)[]).forEach((field) => {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Sanitize a string for safe display (basic XSS prevention).
 */
export function sanitize(str: string): string {
  const el = document.createElement("div");
  el.textContent = str;
  return el.innerHTML;
}

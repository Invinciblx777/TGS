/**
 * Contact-field rules shared by the enquiry and job-application forms, in
 * the browser and on the server. Each returns an error message or undefined.
 */
export const TEXT_LIMITS = {
  name: 120,
  email: 254,
  phone: 32,
} as const;

const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
/** Digits with optional leading +, spaces, dots, dashes, slashes and brackets. */
const PHONE_CHARS = /^\+?[\d\s().\-/]+$/;

export function nameError(value: string): string | undefined {
  if (!value) return "Enter your name.";
  if (value.length > TEXT_LIMITS.name) return `Shorten your name to ${TEXT_LIMITS.name} characters or fewer.`;
}

export function emailError(value: string): string | undefined {
  if (!value) return "Enter your email address.";
  if (value.length > TEXT_LIMITS.email || !EMAIL.test(value)) return "Enter an email address in the format name@example.com.";
}

export function phoneError(value: string, required: boolean): string | undefined {
  if (!value) return required ? "Enter your telephone number." : undefined;
  const digits = value.replace(/\D/g, "").length;
  if (value.length > TEXT_LIMITS.phone || !PHONE_CHARS.test(value) || digits < 6 || digits > 15) {
    return "Enter a telephone number with 6 to 15 digits. You can start with + and a country code.";
  }
}

/** Reads a trimmed text field from submitted form data. */
export function textField(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

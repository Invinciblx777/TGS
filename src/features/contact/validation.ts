import { emailError, nameError, phoneError, TEXT_LIMITS } from "@/components/form/rules";

/**
 * Enquiry rules shared by the browser and the server. The server always
 * re-validates; the browser check only saves a round trip. Name, email and
 * telephone rules are shared with the job-application form.
 */
export type EnquiryField = "name" | "email" | "phone" | "message";

export type EnquiryValues = Record<EnquiryField, string>;

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const FIELD_ORDER: readonly EnquiryField[] = ["name", "email", "phone", "message"];

export const LIMITS = {
  ...TEXT_LIMITS,
  messageMin: 20,
  message: 3000,
} as const;

export const EMPTY_VALUES: EnquiryValues = { name: "", email: "", phone: "", message: "" };

export function readValues(data: FormData): EnquiryValues {
  const text = (key: EnquiryField) => {
    const value = data.get(key);
    return typeof value === "string" ? value : "";
  };
  return {
    name: text("name").trim(),
    email: text("email").trim(),
    phone: text("phone").trim(),
    message: text("message").trim(),
  };
}

export function validateField(field: EnquiryField, values: EnquiryValues): string | undefined {
  const value = values[field];
  switch (field) {
    case "name":
      return nameError(value);
    case "email":
      return emailError(value);
    case "phone":
      return phoneError(value, false);
    case "message":
      if (!value) return "Tell us about your project.";
      if (value.length < LIMITS.messageMin)
        return `Add a little more detail: at least ${LIMITS.messageMin} characters.`;
      if (value.length > LIMITS.message) return `Shorten your message to ${LIMITS.message} characters or fewer.`;
      return;
  }
}

export function validate(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  for (const field of FIELD_ORDER) {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}

export const FIELD_LABELS: Record<EnquiryField, string> = {
  name: "Name",
  email: "Email",
  phone: "Telephone",
  message: "About your project",
};

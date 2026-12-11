import { emailError, nameError, phoneError, TEXT_LIMITS, textField } from "@/components/form/rules";

/**
 * Job-application rules shared by the browser and the server. The server
 * always re-validates, and also checks the file's contents, the role and
 * the spam check; the browser check only saves a round trip.
 */
export type ApplicationField = "role" | "name" | "email" | "phone" | "resume";

export type ApplicationValues = Record<Exclude<ApplicationField, "resume">, string>;

export type ApplicationErrors = Partial<Record<ApplicationField, string>>;

export const APPLICATION_FIELDS: readonly ApplicationField[] = ["role", "name", "email", "phone", "resume"];

export const APPLICATION_LABELS: Record<ApplicationField, string> = {
  role: "Role",
  name: "Full name",
  email: "Email",
  phone: "Telephone",
  resume: "Résumé",
};

export const LIMITS = TEXT_LIMITS;

/** Value of the role field for a general (talent community) application. */
export const GENERAL_ROLE = "general";

/** 5 MB. The server action body limit in next.config.ts leaves room above it. */
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;

export const RESUME_TYPES = {
  pdf: { label: "PDF", mime: "application/pdf" },
  docx: { label: "Word (.docx)", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
} as const;

export type ResumeExtension = keyof typeof RESUME_TYPES;

/** For the file input's accept attribute. */
export const RESUME_ACCEPT = ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

/** Shown beside the upload field. */
export const RESUME_HINT = "PDF or Word (.docx), up to 5 MB.";

export const EMPTY_APPLICATION: ApplicationValues = { role: "", name: "", email: "", phone: "" };

export function readApplication(data: FormData): ApplicationValues {
  return {
    role: textField(data, "role"),
    name: textField(data, "name"),
    email: textField(data, "email"),
    phone: textField(data, "phone"),
  };
}

export function textError(field: Exclude<ApplicationField, "resume">, values: ApplicationValues): string | undefined {
  switch (field) {
    case "role":
      return values.role ? undefined : "Choose the role you are applying for.";
    case "name":
      return nameError(values.name);
    case "email":
      return emailError(values.email);
    case "phone":
      return phoneError(values.phone, true);
  }
}

export function resumeExtension(fileName: string): ResumeExtension | undefined {
  const extension = fileName.toLowerCase().split(".").pop();
  return extension === "pdf" || extension === "docx" ? extension : undefined;
}

/** Name, type and size checks (the server also checks the contents). */
export function resumeError(file: { name: string; size: number } | null): string | undefined {
  if (!file || (file.size === 0 && !file.name)) return "Choose your résumé file.";
  if (!resumeExtension(file.name)) return "The selected file must be a PDF or a Word (.docx) document.";
  if (file.size === 0) return "The selected file is empty. Choose another file.";
  if (file.size > RESUME_MAX_BYTES) return "The selected file is larger than 5 MB. Choose a smaller file.";
}

/** Text fields in form order, without the résumé. */
export function validateText(values: ApplicationValues): ApplicationErrors {
  const errors: ApplicationErrors = {};
  for (const field of ["role", "name", "email", "phone"] as const) {
    const error = textError(field, values);
    if (error) errors[field] = error;
  }
  return errors;
}

import type { ApplicationErrors, ApplicationValues } from "./application-rules";

export type RoleOption = { value: string; label: string };

/** What the server answers after each submission; the form renders from it. */
export type ApplicationState = {
  status: "idle" | "invalid" | "failed" | "unavailable" | "sent";
  values: ApplicationValues;
  errors: ApplicationErrors;
  /** Roles open at the time of this answer (they may have changed since the page loaded). */
  roles?: readonly RoleOption[];
  /** The server already holds this submission's résumé, so it need not be chosen again. */
  storedResume?: string;
  /** Submitted without JavaScript: the browser has cleared the chosen file. */
  fileCleared?: boolean;
  /** The chosen role closed before the form was sent (its title). */
  roleClosed?: string;
  failure?: "delivery" | "verification";
  /** On success: HR's reference and the role applied for. */
  reference?: string;
  roleTitle?: string;
};

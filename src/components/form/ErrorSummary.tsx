"use client";

import type { Ref } from "react";
import styles from "./Form.module.css";

type ErrorSummaryProps = {
  id: string;
  /** What is being submitted, e.g. "enquiry" or "application". */
  subject: string;
  /** In field order: the id of the control each message links to. */
  errors: readonly { fieldId: string; message: string }[];
  ref?: Ref<HTMLDivElement>;
};

/**
 * Error summary at the top of a form. It receives focus after a failed
 * submit; each message links to its field and moves focus there.
 */
export function ErrorSummary({ id, subject, errors, ref }: ErrorSummaryProps) {
  return (
    <div ref={ref} tabIndex={-1} className={styles.summary} aria-labelledby={id}>
      <h3 id={id}>
        {errors.length === 1 ? "There is 1 problem" : `There are ${errors.length} problems`} with your {subject}
      </h3>
      <ul>
        {errors.map((error) => (
          <li key={error.fieldId}>
            <a
              href={`#${error.fieldId}`}
              onClick={(event) => {
                event.preventDefault();
                const input = document.getElementById(error.fieldId);
                input?.focus();
                input?.scrollIntoView({ block: "center" });
              }}
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Inline error text placed between a field's label and its control. */
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={styles.error}>
      <span className="visually-hidden">Error: </span>
      {message}
    </p>
  );
}

"use client";

import Link from "next/link";
import Script from "next/script";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { ErrorSummary, FieldError } from "@/components/form/ErrorSummary";
import styles from "@/components/form/Form.module.css";
import { submitApplication } from "./actions";
import {
  APPLICATION_FIELDS,
  APPLICATION_LABELS,
  EMPTY_APPLICATION,
  LIMITS,
  RESUME_ACCEPT,
  RESUME_HINT,
  readApplication,
  resumeError,
  textError,
  validateText,
  type ApplicationErrors,
  type ApplicationField,
} from "./application-rules";
import type { ApplicationState, RoleOption } from "./application-state";
import own from "./ApplicationForm.module.css";

type ApplicationFormProps = {
  submissionId: string;
  roles: readonly RoleOption[];
  /** Pre-selected role from ?role=, when it is open. */
  initialRole: string;
  privacy: { summary: string; retention: string };
  /** Spam-check widget, when the intake uses one. */
  spamWidget?: { siteKey: string };
};

type FocusTarget = "summary" | "failure" | "result";

declare global {
  interface Window {
    turnstile?: { reset(widget?: string): void };
  }
}

const fieldId = (field: ApplicationField) => `application-${field}`;

/**
 * Job application form. It works without JavaScript: the server action
 * validates, re-checks the role and re-renders the form with errors and the
 * entered text (browsers clear a file field on reload, and the form then
 * says so). With JavaScript the browser checks first, the chosen file stays
 * selected, errors are listed in a summary that receives focus, and a
 * double click is ignored. The server delivers a submission id only once.
 */
export function ApplicationForm({ submissionId, roles, initialRole, privacy, spamWidget }: ApplicationFormProps) {
  const initial: ApplicationState = { status: "idle", values: { ...EMPTY_APPLICATION, role: initialRole }, errors: {} };
  const [state, formAction, pending] = useActionState(submitApplication, initial);
  const [errors, setErrors] = useState<ApplicationErrors>(state.errors);
  const [attempted, setAttempted] = useState(state.status === "invalid");
  const [handled, setHandled] = useState(state);
  const [focusRequest, setFocusRequest] = useState<{ target: FocusTarget } | null>(null);
  const inFlight = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  if (state !== handled) {
    setHandled(state);
    setErrors(state.errors);
    if (state.status === "invalid") {
      setAttempted(true);
      setFocusRequest({ target: "summary" });
    } else if (state.status === "failed") {
      setFocusRequest({ target: "failure" });
    } else if (state.status === "sent" || state.status === "unavailable") {
      setFocusRequest({ target: "result" });
    }
  }

  useEffect(() => {
    inFlight.current = false;
    // A spam-check token is single use: get a fresh one for the next attempt.
    if (state.status === "failed" || state.status === "invalid") window.turnstile?.reset();
  }, [state]);

  useEffect(() => {
    if (!focusRequest) return;
    ({ summary: summaryRef, failure: failureRef, result: resultRef })[focusRequest.target].current?.focus();
  }, [focusRequest]);

  const hasStoredResume = Boolean(state.storedResume);

  const fileOf = (form: HTMLFormElement) => {
    const input = form.elements.namedItem("resume") as HTMLInputElement | null;
    return input?.files?.[0] ?? null;
  };

  const check = (form: HTMLFormElement): ApplicationErrors => {
    const found = validateText(readApplication(new FormData(form)));
    const file = fileOf(form);
    if (file || !hasStoredResume) {
      const problem = resumeError(file);
      if (problem) found.resume = problem;
    }
    return found;
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || inFlight.current) return;
    const form = event.currentTarget;
    const found = check(form);
    setAttempted(true);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFocusRequest({ target: "summary" });
      return;
    }
    const data = new FormData(form);
    data.set("enhanced", "1");
    inFlight.current = true;
    startTransition(() => formAction(data));
  };

  // After a first attempt, keep each field's message current as it is corrected.
  const onChange = (event: React.FormEvent<HTMLFormElement>) => {
    if (!attempted) return;
    const field = (event.target as HTMLInputElement).name as ApplicationField;
    if (!APPLICATION_FIELDS.includes(field)) return;
    const form = event.currentTarget;
    const error =
      field === "resume"
        ? resumeError(fileOf(form))
        : textError(field, readApplication(new FormData(form)));
    setErrors((previous) => {
      const next = { ...previous };
      if (error) next[field] = error;
      else delete next[field];
      return next;
    });
  };

  if (state.status === "sent") {
    const firstName = state.values.name.split(/\s+/)[0];
    return (
      <div ref={resultRef} tabIndex={-1} className={styles.success}>
        <h3 className="text-h2">Thank you, {firstName}.</h3>
        <p>
          Your application{state.roleTitle ? <> for <strong>{state.roleTitle}</strong></> : null} has been received.
          We will contact you at <strong>{state.values.email}</strong>.
        </p>
        <p className={styles.reference}>Reference: {state.reference}</p>
        <p>
          <Link href="/careers/openings" className={own.textLink}>
            Back to current openings
          </Link>
        </p>
      </div>
    );
  }

  if (state.status === "unavailable") {
    return (
      <div ref={resultRef} tabIndex={-1} className={styles.failure}>
        <h3>Online applications are not available at the moment.</h3>
        <p>Your application was not sent. Please try again later.</p>
      </div>
    );
  }

  const values = state.values;
  const roleOptions = state.roles ?? roles;
  const errorFields = APPLICATION_FIELDS.filter((field) => errors[field]);
  const showSummary = attempted && errorFields.length > 0;

  const describedBy = (field: ApplicationField, ...extra: (string | false)[]) =>
    [...extra, errors[field] && `${fieldId(field)}-error`].filter(Boolean).join(" ") || undefined;

  const invalid = (field: ApplicationField) => (errors[field] ? true : undefined);

  return (
    <form
      className={styles.form}
      action={formAction}
      onSubmit={onSubmit}
      onChange={onChange}
      encType="multipart/form-data"
      noValidate
    >
      {showSummary && (
        <ErrorSummary
          ref={summaryRef}
          id="application-summary-title"
          subject="application"
          errors={errorFields.map((field) => ({ fieldId: fieldId(field), message: errors[field] ?? "" }))}
        />
      )}

      {state.status === "failed" && !pending && (
        <div ref={failureRef} tabIndex={-1} className={styles.failure} role="alert">
          {state.failure === "verification" ? (
            <>
              <h3>We could not confirm this application was sent by a person.</h3>
              <p>Nothing was sent. Complete the check below, if shown, and submit again.</p>
            </>
          ) : (
            <>
              <h3>Your application was not sent.</h3>
              <p>
                Something went wrong while passing it to our team. Your details are still in the form
                {state.storedResume ? " and your résumé is saved securely" : ""}, so you can try again in a
                moment. Submitting again will not send a duplicate.
              </p>
            </>
          )}
        </div>
      )}

      <input type="hidden" name="submissionId" value={submissionId} />

      <div className={styles.field} data-invalid={errors.role ? "" : undefined}>
        <label htmlFor={fieldId("role")}>{APPLICATION_LABELS.role}</label>
        <FieldError id={`${fieldId("role")}-error`} message={errors.role} />
        <select
          id={fieldId("role")}
          name="role"
          className={own.select}
          defaultValue={roleOptions.some((role) => role.value === values.role) ? values.role : ""}
          key={roleOptions.map((role) => role.value).join()}
          aria-invalid={invalid("role")}
          aria-describedby={describedBy("role")}
          required
        >
          <option value="">Choose a role</option>
          {roleOptions.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field} data-invalid={errors.name ? "" : undefined}>
        <label htmlFor={fieldId("name")}>{APPLICATION_LABELS.name}</label>
        <FieldError id={`${fieldId("name")}-error`} message={errors.name} />
        <input
          id={fieldId("name")}
          name="name"
          type="text"
          autoComplete="name"
          maxLength={LIMITS.name}
          defaultValue={values.name}
          aria-invalid={invalid("name")}
          aria-describedby={describedBy("name")}
          required
        />
      </div>

      <div className={styles.field} data-invalid={errors.email ? "" : undefined}>
        <label htmlFor={fieldId("email")}>{APPLICATION_LABELS.email}</label>
        <FieldError id={`${fieldId("email")}-error`} message={errors.email} />
        <input
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          maxLength={LIMITS.email}
          defaultValue={values.email}
          aria-invalid={invalid("email")}
          aria-describedby={describedBy("email")}
          required
        />
      </div>

      <div className={styles.field} data-invalid={errors.phone ? "" : undefined}>
        <label htmlFor={fieldId("phone")}>{APPLICATION_LABELS.phone}</label>
        <p id={`${fieldId("phone")}-hint`} className={styles.hint}>
          Include the country code, for example +44 or +61.
        </p>
        <FieldError id={`${fieldId("phone")}-error`} message={errors.phone} />
        <input
          id={fieldId("phone")}
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={LIMITS.phone}
          defaultValue={values.phone}
          aria-invalid={invalid("phone")}
          aria-describedby={describedBy("phone", `${fieldId("phone")}-hint`)}
          required
        />
      </div>

      <div className={styles.field} data-invalid={errors.resume ? "" : undefined}>
        <label htmlFor={fieldId("resume")}>
          {APPLICATION_LABELS.resume}
          {hasStoredResume && <span className={styles.optional}> (already received)</span>}
        </label>
        <p id={`${fieldId("resume")}-hint`} className={styles.hint}>
          {RESUME_HINT}
        </p>
        {hasStoredResume ? (
          <p id={`${fieldId("resume")}-note`} className={own.note}>
            We already have <strong>{state.storedResume}</strong> from your last attempt, stored securely. You
            don’t need to choose it again. Choose a file only to replace it.
          </p>
        ) : (
          state.fileCleared && (
            <p id={`${fieldId("resume")}-note`} className={own.note}>
              Your browser cleared the file you chose when the page reloaded. Choose your résumé again before you
              submit.
            </p>
          )
        )}
        <FieldError id={`${fieldId("resume")}-error`} message={errors.resume} />
        <input
          id={fieldId("resume")}
          name="resume"
          type="file"
          className={own.file}
          accept={RESUME_ACCEPT}
          aria-invalid={invalid("resume")}
          aria-describedby={describedBy(
            "resume",
            `${fieldId("resume")}-hint`,
            (hasStoredResume || Boolean(state.fileCleared)) && `${fieldId("resume")}-note`,
          )}
          required={!hasStoredResume}
        />
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="application-website">Leave this field empty</label>
        <input id="application-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {spamWidget && (
        <>
          <div className="cf-turnstile" data-sitekey={spamWidget.siteKey} data-response-field-name="cf-turnstile-response" />
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
        </>
      )}

      <div className={own.privacy}>
        <p>{privacy.summary}</p>
        <p>{privacy.retention}</p>
        <p>
          Read the <Link href="/privacy#applications">applicant privacy notice</Link>.
        </p>
      </div>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} aria-disabled={pending || undefined}>
          <span>{pending ? "Sending…" : "Send application"}</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className={styles.pending} role="status">
          {pending ? "Uploading your résumé and sending your application. Please wait." : ""}
        </p>
      </div>
    </form>
  );
}

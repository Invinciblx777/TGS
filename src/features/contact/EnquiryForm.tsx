"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "./actions";
import type { EnquiryState } from "./types";
import {
  EMPTY_VALUES,
  FIELD_LABELS,
  FIELD_ORDER,
  LIMITS,
  readValues,
  validate,
  validateField,
  type EnquiryErrors,
  type EnquiryField,
} from "./validation";
import { ErrorSummary, FieldError } from "@/components/form/ErrorSummary";
import styles from "@/components/form/Form.module.css";

const INITIAL: EnquiryState = { status: "idle", values: EMPTY_VALUES, errors: {} };

type FocusTarget = "summary" | "failure" | "result";

const fieldId = (field: EnquiryField) => `enquiry-${field}`;

/**
 * Enquiry form. It works without JavaScript: the server action validates,
 * delivers and re-renders the form with errors and the entered values. With
 * JavaScript, the browser validates first and keeps everything typed.
 * Errors are reported next to each field and in a summary that receives
 * focus. Submitting is guarded against duplicate clicks, and a repeated
 * submission ID is delivered only once on the server.
 */
export function EnquiryForm({ submissionId }: { submissionId: string }) {
  const [state, formAction, pending] = useActionState(submitEnquiry, INITIAL);
  const [errors, setErrors] = useState<EnquiryErrors>(state.errors);
  const [attempted, setAttempted] = useState(state.status === "invalid");
  const [handled, setHandled] = useState(state);
  const [focusRequest, setFocusRequest] = useState<{ target: FocusTarget } | null>(null);
  const inFlight = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // A new server result: adopt its errors and decide where focus goes.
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

  // The server has answered: allow another submission.
  useEffect(() => {
    inFlight.current = false;
  }, [state]);

  useEffect(() => {
    if (!focusRequest) return;
    const element = {
      summary: summaryRef.current,
      failure: failureRef.current,
      result: resultRef.current,
    }[focusRequest.target];
    element?.focus();
  }, [focusRequest]);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending || inFlight.current) return;
    const data = new FormData(event.currentTarget);
    const found = validate(readValues(data));
    setAttempted(true);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFocusRequest({ target: "summary" });
      return;
    }
    inFlight.current = true;
    startTransition(() => formAction(data));
  };

  // After a first attempt, keep each field's message current as it is corrected.
  const onChange = (event: React.FormEvent<HTMLFormElement>) => {
    if (!attempted) return;
    const target = event.target as HTMLInputElement;
    const field = target.name as EnquiryField;
    if (!FIELD_ORDER.includes(field)) return;
    const error = validateField(field, readValues(new FormData(event.currentTarget)));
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
          Your enquiry has been received. We will reply to <strong>{state.values.email}</strong>.
        </p>
        <p className={styles.reference}>Reference: {state.reference}</p>
      </div>
    );
  }

  if (state.status === "unavailable") {
    return (
      <div ref={resultRef} tabIndex={-1} className={styles.failure}>
        <h3>Online enquiries are temporarily unavailable.</h3>
        <p>Your enquiry was not sent. Please try again later.</p>
      </div>
    );
  }

  const values = state.values;
  const errorFields = FIELD_ORDER.filter((field) => errors[field]);
  const showSummary = attempted && errorFields.length > 0;

  const describedBy = (field: EnquiryField, hint: boolean) =>
    [hint && `${fieldId(field)}-hint`, errors[field] && `${fieldId(field)}-error`].filter(Boolean).join(" ") ||
    undefined;

  const fieldProps = (field: EnquiryField, hint = false) => ({
    id: fieldId(field),
    name: field,
    defaultValue: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describedBy(field, hint),
  });

  const errorText = (field: EnquiryField) => <FieldError id={`${fieldId(field)}-error`} message={errors[field]} />;

  return (
    <form className={styles.form} action={formAction} onSubmit={onSubmit} onChange={onChange} noValidate>
      {showSummary && (
        <ErrorSummary
          ref={summaryRef}
          id="enquiry-summary-title"
          subject="enquiry"
          errors={errorFields.map((field) => ({ fieldId: fieldId(field), message: errors[field] ?? "" }))}
        />
      )}

      {state.status === "failed" && !pending && (
        <div ref={failureRef} tabIndex={-1} className={styles.failure} role="alert">
          <h3>Your enquiry was not sent.</h3>
          <p>
            Something went wrong while sending it. Your details are still in the form, so you can try
            again in a moment.
          </p>
        </div>
      )}

      <input type="hidden" name="submissionId" value={submissionId} />

      <div className={styles.field} data-invalid={errors.name ? "" : undefined}>
        <label htmlFor={fieldId("name")}>{FIELD_LABELS.name}</label>
        {errorText("name")}
        <input {...fieldProps("name")} type="text" autoComplete="name" maxLength={LIMITS.name} required />
      </div>

      <div className={styles.field} data-invalid={errors.email ? "" : undefined}>
        <label htmlFor={fieldId("email")}>{FIELD_LABELS.email}</label>
        {errorText("email")}
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          inputMode="email"
          spellCheck={false}
          maxLength={LIMITS.email}
          required
        />
      </div>

      <div className={styles.field} data-invalid={errors.phone ? "" : undefined}>
        <label htmlFor={fieldId("phone")}>
          {FIELD_LABELS.phone} <span className={styles.optional}>(optional)</span>
        </label>
        <p id={`${fieldId("phone")}-hint`} className={styles.hint}>
          Include the country code if you are outside our area, for example +44 or +61.
        </p>
        {errorText("phone")}
        <input {...fieldProps("phone", true)} type="tel" autoComplete="tel" maxLength={LIMITS.phone} />
      </div>

      <div className={styles.field} data-invalid={errors.message ? "" : undefined}>
        <label htmlFor={fieldId("message")}>{FIELD_LABELS.message}</label>
        <p id={`${fieldId("message")}-hint`} className={styles.hint}>
          What you are planning, where, and how far it has come.
        </p>
        {errorText("message")}
        <textarea {...fieldProps("message", true)} rows={6} maxLength={LIMITS.message} required />
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.privacy}>
        We use these details only to reply to your enquiry. Read our{" "}
        <Link href="/privacy">privacy notice</Link>.
      </p>

      <div className={styles.actions}>
        <button type="submit" className={styles.submit} aria-disabled={pending || undefined}>
          <span>{pending ? "Sending…" : "Send enquiry"}</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className={styles.pending} role="status">
          {pending ? "Sending your enquiry. Please wait." : ""}
        </p>
      </div>
    </form>
  );
}

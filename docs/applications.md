# Job applications: intake, storage, scanning, delivery and deletion

This describes how `/careers/apply` handles an application and what TGS must
provide before online applications are switched on. The code is in
`src/features/careers/` (`actions.ts`, `intake.ts`, `storage.ts`,
`scanner.ts`, `application-rules.ts`).

## When the form appears

Online applications are **off** unless all of the following are in place. With
any one missing, role pages say "Online applications are not open yet" and
`/careers/apply` shows no form and no upload field. The server logs which
settings are missing, without their values.

| Requirement | Setting |
| --- | --- |
| Approved applicant privacy and retention wording | `careersContent.applications.privacy` in `src/features/careers/data.ts` (summary, retention, details) |
| HR destination | `RECRUITMENT_WEBHOOK_URL` (https) and `RECRUITMENT_WEBHOOK_TOKEN` |
| Private storage | `RECRUITMENT_STORAGE_DIR`: an absolute path on a persistent volume, outside the app's `public/` and `.next/` folders |
| Malware scanning | `RECRUITMENT_CLAMD`: `host:port` of a ClamAV daemon |
| Spam protection | `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile) |

These settings are separate from the enquiry settings (`ENQUIRY_WEBHOOK_*`).
Never reuse a token between them. Careers content itself (`careersContent`)
must also be approved; without it every careers route returns 404.

## What happens on submission

1. **Validation.** The browser checks the fields first. The server checks them
   again: name, email, telephone (6–15 digits), and the role. The résumé must be
   a PDF or a Word `.docx`, no larger than 5 MB, and its contents must match its
   type (PDF files start with `%PDF-`; `.docx` files are ZIP packages that
   contain `word/document.xml`). Next.js accepts request bodies up to 8 MB
   (`next.config.ts`), so a file slightly over the limit still gets a clear
   message.
2. **Role re-check.** The role must still be open at the moment of submission:
   not `closed`, and before its `closesAt` time. An applicant with an old tab
   is told the role has closed and that nothing was sent. The role list is
   refreshed in place, and their typed details and chosen file are kept.
3. **Spam check.** A hidden honeypot field, then Cloudflare Turnstile verified
   on the server. The submission id is used as Turnstile's idempotency key.
4. **Malware scan.** The file is streamed to ClamAV (`INSTREAM`) before it is
   written anywhere. An infected file is refused with a neutral message. If
   the scanner is unreachable, nothing is accepted and the applicant can retry.
5. **Private storage.** The file is written to
   `RECRUITMENT_STORAGE_DIR/<submission id>/resume.<pdf|docx>` with
   `meta.json` (original file name, size, SHA-256, stored time). The folder
   has mode 0700 and the files 0600. Files are written to a temporary name,
   then renamed. Nothing is placed in `public/`, and no URL serves these
   files.
6. **Delivery to HR.** The server POSTs JSON to `RECRUITMENT_WEBHOOK_URL`, with
   `Authorization: Bearer <token>` and `Idempotency-Key: <submission id>`.
   The body contains `type: "job-application"`, the submission id and time,
   the role (slug and title, or `general`), the applicant's name, email and
   telephone, and the résumé's metadata and storage key. It also contains the
   file as `resume.contentBase64`. The endpoint must answer 2xx only once HR
   has accepted the application. It may return `{ "reference": "…" }`, which
   is shown to the applicant.
7. **Success** is shown only after that 2xx answer. The stored `meta.json` is
   then marked as delivered, with the reference.

Logs contain the submission id and the outcome only, never names, contact
details, file names or file contents.

## Retries and duplicates

- Each form carries a random submission id. A double click is ignored in the
  browser. On the server, a second request with the same id shares the
  running attempt or reuses its confirmed result.
- **Storage succeeded, delivery failed:** the applicant sees "Your
  application was not sent", with their details still in the form and a note
  that their résumé is saved. Submitting again reads the stored file and
  retries delivery only, under the same idempotency key. They do not need to
  choose the file again. HR receives one application.
- **Already delivered:** submitting the same id again (for example after Back)
  returns the same confirmation without contacting HR.
- **Without JavaScript:** the form still works. Browsers empty a file field
  whenever the page reloads, so after a recoverable error the form says the
  file must be chosen again, unless the server already holds it.

## Deletion under the retention policy

Run `npm run applications:purge` daily (cron or a scheduled job) with
`RECRUITMENT_STORAGE_DIR` and `RECRUITMENT_RETENTION_DAYS` set. It deletes
each submission folder older than the retention period, plus abandoned
folders without metadata that are more than a day old. It prints counts only.
Use `--dry-run` to check first. The HR system's own copy follows TGS's HR
retention policy, which the privacy wording must state.

## Hosting note

Filesystem storage needs a persistent, private volume (a VPS or container
with a mounted disk). On serverless hosting, replace `filesystemStorage` with
an adapter for a private object store that implements the same
`ResumeStorage` interface (`intake-types.ts`). For example: a bucket with
public access blocked, server-side encryption, and a lifecycle rule matching
the retention period.

## Testing locally

The test build (`npm run build:test`, `npm run start:test`) replaces the
intake with `test/fixtures/careers/test-intake.ts`:

- **Storage:** the real filesystem storage in `<os temp>/tgs-test-applications`.
- **Scanner:** a file containing `TGS-FIXTURE-MALWARE-MARKER` counts as infected.
- **Spam check:** always passes (the honeypot still applies).
- **HR delivery:** logged, with no personal data.
  - An address at `fail.test` always fails.
  - An address at `fail-once.test` fails once per submission, then succeeds.

Synthetic résumés are in `test/fixtures/careers/resumes/`. Switches read when
the server starts:

- `TGS_TEST_INTAKE=off` behaves as unconfigured production.
- `TGS_TEST_INTAKE=production` runs the real configuration checks.
- `TGS_TEST_ZERO_OPENINGS=1` removes every opening.
- `TGS_TEST_CLOSED_OPENINGS=slug,…` closes the listed roles.

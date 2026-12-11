# Enquiry delivery

The enquiry form at `/contact#enquire` sends enquiries from the server only. The browser never talks to the delivery service.

## States

| Configuration | What visitors see |
| --- | --- |
| Nothing configured (the production default) | "Online enquiries are temporarily unavailable". The form is **not** shown, so no personal details are requested. |
| `ENQUIRY_WEBHOOK_URL` set to a valid `https://` URL | The form. Success is shown only after the endpoint answers `2xx`. Any other answer, a timeout (10 s) or a network error shows "Your enquiry was not sent", and the visitor's entries are kept. |
| Test build (`npm run build:test`) | The form, delivered to the local test adapter (`test/fixtures/enquiry-test-adapter.ts`). Production builds cannot include this adapter. |

The configuration is read on every request to `/contact`, so changing it needs a restart, not a rebuild.

## Production configuration

Set these environment variables on the server:

| Variable | Required | Purpose |
| --- | --- | --- |
| `ENQUIRY_WEBHOOK_URL` | yes | HTTPS endpoint approved by TGS: a form-to-email service, CRM intake or automation webhook. `http://` URLs and malformed URLs are refused. |
| `ENQUIRY_WEBHOOK_TOKEN` | recommended | Sent as `Authorization: Bearer <token>`. The receiver should reject requests without it. |

See `.env.example`.

### Request sent to the endpoint

`POST` with `Content-Type: application/json` and `Idempotency-Key: <submissionId>`:

```json
{
  "type": "website-enquiry",
  "name": "…",
  "email": "…",
  "phone": "…",
  "message": "…",
  "submissionId": "uuid",
  "submittedAt": "2026-12-10T12:00:00.000Z",
  "pageUrl": "https://…/contact"
}
```

`phone` may be an empty string because the field is optional. The endpoint should:

1. Answer `2xx` only after it has stored or forwarded the enquiry.
2. Optionally return `{ "reference": "…" }`, which is shown to the visitor. Otherwise the first 8 characters of the submission ID are shown.
3. Treat a repeated `Idempotency-Key` as the same enquiry.

## Protection already in place

| Protection | How it works |
| --- | --- |
| Validation | The same rules run in the browser and on the server (`src/features/contact/validation.ts`). |
| Duplicate submissions | The submit button ignores clicks while sending. The server shares one delivery per submission ID, and remembers confirmed deliveries for 30 minutes in each server instance. |
| Bots | A hidden honeypot field is never delivered when filled in. Next.js also checks the request origin for server actions. |
| Privacy in logs | Server logs record the submission ID and HTTP status only, never the message. |

## Not yet in place: decide before launch

- Rate limiting per IP address, for example at the host or CDN.
- An auto-reply to the visitor, if wanted. That belongs to the receiving service.
- Retention: how long the receiving service keeps enquiries. This feeds the privacy notice.

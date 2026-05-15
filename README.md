# UMak_Email

> React Email templates pre-branded with UMak. Inline-styled (email-client compat) from [`@umak/design-tokens`](https://github.com/UMakPH/UMak_DesignTokens) so colors and typography stay locked to spec.

**npm:** `@umak/email` · **Category:** Transactional email · daily-driver value

## Status

Status: v0.1.0 — implemented (6 templates + 3 adapters). All templates export clean HTML via `npx react-email export` and ship a plain-text variant.

## Templates

| Template | Public-facing | Purpose |
|---|---|---|
| `enrollment-confirmation` | yes | Post-registration receipt with course list + total units |
| `or-receipt` | yes | Official receipt for payment, print-friendly particulars table |
| `faculty-announcement` | yes | Department broadcast with optional urgent badge + CTA |
| `alumni-newsletter` | yes | Masthead, sections, footer with unsubscribe/preferences |
| `password-reset` | no (auth) | Generic password-reset flow with expiry |
| `verify-email` | no (auth) | Generic email verification with code + link |

Every template's React component is the default export; a `text()` builder is a
named export producing the plain-text alternative.

## Usage

```ts
import { render } from "@umak/email";
import { createResendAdapter } from "@umak/email/adapters/resend";

const { html, text } = await render("enrollment-confirmation", {
  studentName: "Juan Dela Cruz",
  studentNo: "2024-00123",
  // ...
});

const { send } = createResendAdapter(); // reads RESEND_API_KEY
await send({
  from: "UMak CIC <no-reply@umak.edu.ph>",
  to: "student@umak.edu.ph",
  subject: "Enrollment Confirmed",
  html,
  text,
});
```

Adapters (`@umak/email/adapters/{resend,postmark,ses}`) all expose the same
typed `send(params: SendEmailParams) => Promise<SendEmailResult>` contract, so
providers are interchangeable. The provider SDKs (`resend`, `postmark`,
`@aws-sdk/client-ses`) are optional peer dependencies, imported lazily.

## Brand compliance

- All color/spacing/typography resolves from `@umak/design-tokens` (`src/theme.ts`). No brand hex is authored in this repo.
- Masthead is solid `#111c4e` (token `primary`) — never white, no gradient.
- `#f5ec3a` (token `secondary`) appears only as the small accent badge / single highest-priority element, never as a text background.
- Metropolis-led UI font stack on every text node; Marcellus is not used (web/email surface).
- Public-facing templates carry the verbatim UMak registered-trademark notice in the footer (from `brand['copyright-notice']`).

## Scripts

```bash
npm run dev      # react-email preview server (hot reload)
npm run export   # npx react-email export → .react-email-out/*.html
npm run build    # tsup → dist (ESM + CJS + d.ts)
npm run render   # smoke: render all 6 templates to html+text (run after build)
```

## License

MIT — Maintained by JR Grate, Center for Integrated Communications (CIC), University of Makati.

# UMak_Email

> React Email templates pre-branded with UMak. Inline-styled (email-client compat) from [`@umak/design-tokens`](https://github.com/UMakPH/UMak_DesignTokens) so colors and typography stay locked to spec.

**npm:** `@umak/email` · **Category:** Transactional email · daily-driver value · **Effort:** M (1–2 weeks)

## Templates (planned)

- `enrollment-confirmation` — student-facing, post-registration receipt with course list.
- `or-receipt` — official receipt for payment, formatted for printing.
- `faculty-announcement` — broadcast to a department list, supports rich body.
- `alumni-newsletter` — masthead, sections, footer with unsubscribe.
- `password-reset` / `verify-email` — generic auth flow.

## Why it matters

- Genuinely useful day-to-day — every university comms team needs these.
- One of the few places the **Marcellus** print-only rule actually surfaces (formal correspondence, OR receipts).
- Pairs naturally with [`UMak_Automations`](https://github.com/UMakPH/UMak_Automations) workflows that trigger emails on webhooks.

## Tech stack

React Email, TypeScript. Adapters for Resend, Postmark, and AWS SES. Storybook-style preview server for editing templates with hot reload.

## Status

Skeleton. See [`UMak_Workspace/ECOSYSTEM.md`](https://github.com/UMakPH/UMak_Workspace) §15 for the full roadmap.

## License

MIT — Maintained by JR Grate, Center for Integrated Communications (CIC), University of Makati.

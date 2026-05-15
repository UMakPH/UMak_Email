/**
 * Shared adapter contract. Every provider adapter (Resend, Postmark, SES)
 * exposes a `send()` with this exact signature so callers can swap providers
 * without changing call sites.
 */
export interface SendEmailParams {
  /** Verified sender, e.g. `"UMak CIC <no-reply@umak.edu.ph>"`. */
  from: string;
  /** One or more recipients. */
  to: string | string[];
  subject: string;
  /** Rendered HTML body (from a UMak_Email template). */
  html: string;
  /** Plain-text alternative (from the template's `text()` export). */
  text: string;
  replyTo?: string;
  cc?: string | string[];
  bcc?: string | string[];
}

export interface SendEmailResult {
  /** Provider-assigned message id, when available. */
  id: string | null;
  provider: "resend" | "postmark" | "ses";
}

export type SendEmail = (params: SendEmailParams) => Promise<SendEmailResult>;

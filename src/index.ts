/**
 * @umak/email — public entry point.
 *
 * Exposes every template component, its props type, and its `text()` plain-text
 * builder, plus a `render()` helper that returns `{ html, text }` ready to hand
 * to any adapter's `send()`.
 */
import * as React from "react";
import { render as reactEmailRender } from "@react-email/render";

import EnrollmentConfirmation, {
  text as enrollmentConfirmationText,
} from "../emails/enrollment-confirmation.js";
import OrReceipt, { text as orReceiptText } from "../emails/or-receipt.js";
import FacultyAnnouncement, {
  text as facultyAnnouncementText,
} from "../emails/faculty-announcement.js";
import AlumniNewsletter, {
  text as alumniNewsletterText,
} from "../emails/alumni-newsletter.js";
import PasswordReset, {
  text as passwordResetText,
} from "../emails/password-reset.js";
import VerifyEmail, {
  text as verifyEmailText,
} from "../emails/verify-email.js";

export { EnrollmentConfirmation, enrollmentConfirmationText };
export { OrReceipt, orReceiptText };
export { FacultyAnnouncement, facultyAnnouncementText };
export { AlumniNewsletter, alumniNewsletterText };
export { PasswordReset, passwordResetText };
export { VerifyEmail, verifyEmailText };

export type { EnrollmentConfirmationProps } from "../emails/enrollment-confirmation.js";
export type { OrReceiptProps } from "../emails/or-receipt.js";
export type { FacultyAnnouncementProps } from "../emails/faculty-announcement.js";
export type { AlumniNewsletterProps } from "../emails/alumni-newsletter.js";
export type { PasswordResetProps } from "../emails/password-reset.js";
export type { VerifyEmailProps } from "../emails/verify-email.js";

export type { SendEmail, SendEmailParams, SendEmailResult } from "./adapters/types.js";

export const templates = {
  "enrollment-confirmation": {
    Component: EnrollmentConfirmation,
    text: enrollmentConfirmationText,
  },
  "or-receipt": { Component: OrReceipt, text: orReceiptText },
  "faculty-announcement": {
    Component: FacultyAnnouncement,
    text: facultyAnnouncementText,
  },
  "alumni-newsletter": {
    Component: AlumniNewsletter,
    text: alumniNewsletterText,
  },
  "password-reset": { Component: PasswordReset, text: passwordResetText },
  "verify-email": { Component: VerifyEmail, text: verifyEmailText },
} as const;

export type TemplateName = keyof typeof templates;

/**
 * Render a template to `{ html, text }`. Pass the props through to both the
 * React component and its text builder.
 */
export async function render<P extends Record<string, unknown>>(
  name: TemplateName,
  props?: P,
): Promise<{ html: string; text: string }> {
  const entry = templates[name];
  const Component = entry.Component as (p?: P) => React.JSX.Element;
  const html = await reactEmailRender(Component(props), { pretty: true });
  const textBuilder = entry.text as (p?: P) => string;
  return { html, text: textBuilder(props) };
}

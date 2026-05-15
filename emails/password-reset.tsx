import * as React from "react";
import { Section } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import { Paragraph, PrimaryButton } from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface PasswordResetProps {
  userName: string;
  resetUrl: string;
  expiresInMinutes: number;
}

const sample: PasswordResetProps = {
  userName: "Juan",
  resetUrl: "https://accounts.umak.edu.ph/reset?token=SAMPLE_TOKEN",
  expiresInMinutes: 30,
};

export function PasswordReset({
  userName = sample.userName,
  resetUrl = sample.resetUrl,
  expiresInMinutes = sample.expiresInMinutes,
}: Partial<PasswordResetProps> = {}): React.JSX.Element {
  return (
    <Layout
      preview="Reset your UMak account password"
      heading="Password Reset"
    >
      <Paragraph>Hi {userName},</Paragraph>
      <Paragraph>
        We received a request to reset the password for your University of
        Makati account. Click the button below to choose a new password.
      </Paragraph>

      <Section style={{ margin: `${theme.space.lg} 0` }}>
        <PrimaryButton href={resetUrl}>Reset Password</PrimaryButton>
      </Section>

      <Paragraph>
        This link will expire in <strong>{expiresInMinutes} minutes</strong>.
        If you did not request a password reset, you can safely ignore this
        email — your password will remain unchanged.
      </Paragraph>

      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          margin: `${theme.space.lg} 0 0 0`,
          wordBreak: "break-all",
        }}
      >
        If the button does not work, copy and paste this link into your browser:
        <br />
        {resetUrl}
      </p>
    </Layout>
  );
}

export function text(props: Partial<PasswordResetProps> = {}): string {
  const p = { ...sample, ...props };
  return [
    "UNIVERSITY OF MAKATI — PASSWORD RESET",
    "",
    `Hi ${p.userName},`,
    "",
    "We received a request to reset the password for your University of Makati account.",
    "Use the link below to choose a new password:",
    "",
    p.resetUrl,
    "",
    `This link will expire in ${p.expiresInMinutes} minutes.`,
    "If you did not request a password reset, you can safely ignore this email.",
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
  ].join("\n");
}

export default PasswordReset;

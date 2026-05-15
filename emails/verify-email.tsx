import * as React from "react";
import { Section } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import { Paragraph, PrimaryButton } from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface VerifyEmailProps {
  userName: string;
  verifyUrl: string;
  code: string;
  expiresInMinutes: number;
}

const sample: VerifyEmailProps = {
  userName: "Juan",
  verifyUrl: "https://accounts.umak.edu.ph/verify?token=SAMPLE_TOKEN",
  code: "482913",
  expiresInMinutes: 15,
};

export function VerifyEmail({
  userName = sample.userName,
  verifyUrl = sample.verifyUrl,
  code = sample.code,
  expiresInMinutes = sample.expiresInMinutes,
}: Partial<VerifyEmailProps> = {}): React.JSX.Element {
  return (
    <Layout
      preview="Verify your UMak email address"
      heading="Verify Your Email"
    >
      <Paragraph>Hi {userName},</Paragraph>
      <Paragraph>
        Thanks for creating a University of Makati account. Confirm this email
        address to activate your account.
      </Paragraph>

      <Section style={{ margin: `${theme.space.lg} 0` }}>
        <PrimaryButton href={verifyUrl}>Verify Email Address</PrimaryButton>
      </Section>

      <Paragraph>Or enter this verification code:</Paragraph>
      <Section
        style={{
          backgroundColor: theme.color.surface,
          borderRadius: theme.radius.card,
          padding: theme.space.lg,
          textAlign: "center",
          marginBottom: theme.space.lg,
        }}
      >
        <span
          style={{
            ...typeStyle("headline-md"),
            color: theme.color.primary,
            letterSpacing: "0.3em",
          }}
        >
          {code}
        </span>
      </Section>

      <Paragraph>
        This code expires in <strong>{expiresInMinutes} minutes</strong>. If you
        did not create this account, you can safely ignore this email.
      </Paragraph>

      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          margin: `${theme.space.lg} 0 0 0`,
          wordBreak: "break-all",
        }}
      >
        If the button does not work, paste this link into your browser:
        <br />
        {verifyUrl}
      </p>
    </Layout>
  );
}

export function text(props: Partial<VerifyEmailProps> = {}): string {
  const p = { ...sample, ...props };
  return [
    "UNIVERSITY OF MAKATI — VERIFY YOUR EMAIL",
    "",
    `Hi ${p.userName},`,
    "",
    "Thanks for creating a University of Makati account.",
    "Confirm this email address to activate your account:",
    "",
    p.verifyUrl,
    "",
    `Or enter this verification code: ${p.code}`,
    `This code expires in ${p.expiresInMinutes} minutes.`,
    "",
    "If you did not create this account, you can safely ignore this email.",
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
  ].join("\n");
}

export default VerifyEmail;

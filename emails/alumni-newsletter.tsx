import * as React from "react";
import { Section, Hr, Link } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import { Paragraph, PrimaryButton } from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface NewsletterStory {
  title: string;
  body: string;
  readMoreUrl?: string;
}

export interface AlumniNewsletterProps {
  issue: string;
  intro: string;
  stories: NewsletterStory[];
  featuredCtaLabel: string;
  featuredCtaUrl: string;
  unsubscribeUrl: string;
  preferencesUrl: string;
}

const sample: AlumniNewsletterProps = {
  issue: "Heron Connect — May 2026",
  intro:
    "Welcome back, Herons! Here is what is happening across the University of Makati alumni community this month.",
  stories: [
    {
      title: "Homecoming 2026 Registration Now Open",
      body: "Join thousands of fellow Herons this December for the biggest alumni homecoming yet. Early-bird slots are limited.",
      readMoreUrl: "https://alumni.umak.edu.ph/homecoming",
    },
    {
      title: "Mentorship Program: Give Back to Students",
      body: "Share your industry experience with graduating Herons. Mentors commit just two hours a month for one semester.",
      readMoreUrl: "https://alumni.umak.edu.ph/mentorship",
    },
    {
      title: "Alumni Spotlight: Class of 2015",
      body: "Read how three CCIS graduates built a fintech startup now serving over a million Filipinos.",
      readMoreUrl: "https://alumni.umak.edu.ph/spotlight",
    },
  ],
  featuredCtaLabel: "Register for Homecoming",
  featuredCtaUrl: "https://alumni.umak.edu.ph/homecoming",
  unsubscribeUrl: "https://alumni.umak.edu.ph/unsubscribe?t=TOKEN",
  preferencesUrl: "https://alumni.umak.edu.ph/preferences?t=TOKEN",
};

export function AlumniNewsletter({
  issue = sample.issue,
  intro = sample.intro,
  stories = sample.stories,
  featuredCtaLabel = sample.featuredCtaLabel,
  featuredCtaUrl = sample.featuredCtaUrl,
  unsubscribeUrl = sample.unsubscribeUrl,
  preferencesUrl = sample.preferencesUrl,
}: Partial<AlumniNewsletterProps> = {}): React.JSX.Element {
  return (
    <Layout preview={issue} heading={issue} publicFacing>
      <Paragraph>{intro}</Paragraph>

      {stories.map((s, i) => (
        <Section key={i} style={{ marginBottom: theme.space.lg }}>
          <p
            style={{
              ...typeStyle("headline-sm"),
              color: theme.color.primary,
              margin: `0 0 ${theme.space.sm} 0`,
            }}
          >
            {s.title}
          </p>
          <p
            style={{
              ...typeStyle("body-md"),
              color: theme.color.textPrimary,
              margin: `0 0 ${theme.space.sm} 0`,
            }}
          >
            {s.body}
          </p>
          {s.readMoreUrl ? (
            <Link
              href={s.readMoreUrl}
              style={{
                ...typeStyle("label-md"),
                color: theme.color.tertiary,
                textTransform: "uppercase",
              }}
            >
              Read more →
            </Link>
          ) : null}
          {i < stories.length - 1 ? (
            <Hr
              style={{
                borderColor: theme.color.divider,
                margin: `${theme.space.lg} 0 0 0`,
              }}
            />
          ) : null}
        </Section>
      ))}

      <Section
        style={{
          backgroundColor: theme.color.surface,
          borderRadius: theme.radius.card,
          padding: theme.space.lg,
          textAlign: "center",
          marginTop: theme.space.lg,
        }}
      >
        <PrimaryButton href={featuredCtaUrl}>{featuredCtaLabel}</PrimaryButton>
      </Section>

      <Hr style={{ borderColor: theme.color.divider, margin: `${theme.space.xl} 0 ${theme.space.md} 0` }} />
      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          margin: "0",
        }}
      >
        You are receiving this because you are a registered University of Makati
        alumnus.{" "}
        <Link href={preferencesUrl} style={{ color: theme.color.tertiary }}>
          Update preferences
        </Link>{" "}
        ·{" "}
        <Link href={unsubscribeUrl} style={{ color: theme.color.tertiary }}>
          Unsubscribe
        </Link>
      </p>
    </Layout>
  );
}

export function text(props: Partial<AlumniNewsletterProps> = {}): string {
  const p = { ...sample, ...props };
  const storyLines = p.stories.flatMap((s) => [
    `## ${s.title}`,
    s.body,
    s.readMoreUrl ? `Read more: ${s.readMoreUrl}` : "",
    "",
  ]);
  return [
    `UNIVERSITY OF MAKATI — ${p.issue}`,
    "",
    p.intro,
    "",
    ...storyLines,
    `${p.featuredCtaLabel}: ${p.featuredCtaUrl}`,
    "",
    "You are receiving this because you are a registered University of Makati alumnus.",
    `Update preferences: ${p.preferencesUrl}`,
    `Unsubscribe: ${p.unsubscribeUrl}`,
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
    "© 2025 University of Makati. All rights reserved.",
  ].join("\n");
}

export default AlumniNewsletter;

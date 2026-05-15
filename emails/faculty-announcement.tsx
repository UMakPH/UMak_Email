import * as React from "react";
import { Section, Hr } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import { Paragraph, AccentBadge, PrimaryButton } from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface FacultyAnnouncementProps {
  department: string;
  subject: string;
  bodyParagraphs: string[];
  senderName: string;
  senderTitle: string;
  ctaLabel?: string;
  ctaUrl?: string;
  priority?: "normal" | "urgent";
}

const sample: FacultyAnnouncementProps = {
  department: "College of Computing & Information Sciences",
  subject: "Mid-Semester Grade Submission Deadline",
  bodyParagraphs: [
    "This is a reminder that mid-semester grades for all sections must be submitted through the Faculty Portal no later than 5:00 PM on Friday.",
    "Sections with incomplete submissions will be flagged to the College Dean. If you encounter any issue with the portal, please coordinate with the CCIS Secretariat immediately.",
  ],
  senderName: "Dr. Maria Santos",
  senderTitle: "Dean, CCIS",
  ctaLabel: "Open Faculty Portal",
  ctaUrl: "https://portal.umak.edu.ph/faculty/grades",
  priority: "urgent",
};

export function FacultyAnnouncement({
  department = sample.department,
  subject = sample.subject,
  bodyParagraphs = sample.bodyParagraphs,
  senderName = sample.senderName,
  senderTitle = sample.senderTitle,
  ctaLabel = sample.ctaLabel,
  ctaUrl = sample.ctaUrl,
  priority = sample.priority,
}: Partial<FacultyAnnouncementProps> = {}): React.JSX.Element {
  return (
    <Layout
      preview={`${department}: ${subject}`}
      heading="Faculty Announcement"
      publicFacing
    >
      {priority === "urgent" ? (
        <div style={{ marginBottom: theme.space.md }}>
          <AccentBadge>Urgent</AccentBadge>
        </div>
      ) : null}
      <p
        style={{
          ...typeStyle("label-md"),
          color: theme.color.textSecondary,
          margin: `0 0 ${theme.space.xs} 0`,
          textTransform: "uppercase",
        }}
      >
        {department}
      </p>
      <p
        style={{
          ...typeStyle("headline-sm"),
          color: theme.color.primary,
          margin: `0 0 ${theme.space.lg} 0`,
        }}
      >
        {subject}
      </p>

      {bodyParagraphs.map((para, i) => (
        <Paragraph key={i}>{para}</Paragraph>
      ))}

      {ctaLabel && ctaUrl ? (
        <Section style={{ marginTop: theme.space.lg }}>
          <PrimaryButton href={ctaUrl}>{ctaLabel}</PrimaryButton>
        </Section>
      ) : null}

      <Hr style={{ borderColor: theme.color.divider, margin: `${theme.space.xl} 0 ${theme.space.md} 0` }} />
      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textPrimary,
          margin: "0",
          fontWeight: 600,
        }}
      >
        {senderName}
      </p>
      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          margin: "0",
        }}
      >
        {senderTitle}
      </p>
    </Layout>
  );
}

export function text(props: Partial<FacultyAnnouncementProps> = {}): string {
  const p = { ...sample, ...props };
  return [
    "UNIVERSITY OF MAKATI — FACULTY ANNOUNCEMENT",
    p.priority === "urgent" ? "[URGENT]" : "",
    "",
    p.department.toUpperCase(),
    p.subject,
    "",
    ...p.bodyParagraphs,
    "",
    p.ctaLabel && p.ctaUrl ? `${p.ctaLabel}: ${p.ctaUrl}` : "",
    "",
    p.senderName,
    p.senderTitle,
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
    "© 2025 University of Makati. All rights reserved.",
  ]
    .filter((l) => l !== "")
    .join("\n");
}

export default FacultyAnnouncement;

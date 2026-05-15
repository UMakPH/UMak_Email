import * as React from "react";
import { Section, Hr } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import {
  Paragraph,
  SectionTitle,
  InfoRow,
  AccentBadge,
  PrimaryButton,
} from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface EnrollmentCourse {
  code: string;
  title: string;
  units: number;
  schedule: string;
}

export interface EnrollmentConfirmationProps {
  studentName: string;
  studentNo: string;
  program: string;
  term: string;
  courses: EnrollmentCourse[];
  portalUrl: string;
}

const sample: EnrollmentConfirmationProps = {
  studentName: "Juan Dela Cruz",
  studentNo: "2024-00123",
  program: "BS Computer Science",
  term: "1st Semester, A.Y. 2025–2026",
  courses: [
    { code: "CS 311", title: "Algorithms & Complexity", units: 3, schedule: "MWF 09:00–10:00" },
    { code: "CS 312", title: "Software Engineering I", units: 3, schedule: "TTh 13:00–14:30" },
    { code: "GE 7", title: "Ethics", units: 3, schedule: "MWF 11:00–12:00" },
  ],
  portalUrl: "https://portal.umak.edu.ph/enrollment",
};

export function EnrollmentConfirmation({
  studentName = sample.studentName,
  studentNo = sample.studentNo,
  program = sample.program,
  term = sample.term,
  courses = sample.courses,
  portalUrl = sample.portalUrl,
}: Partial<EnrollmentConfirmationProps> = {}): React.JSX.Element {
  const totalUnits = courses.reduce((s, c) => s + c.units, 0);
  return (
    <Layout
      preview={`Enrollment confirmed for ${term}`}
      heading="Enrollment Confirmation"
      publicFacing
    >
      <div style={{ marginBottom: theme.space.md }}>
        <AccentBadge>Enrollment Confirmed</AccentBadge>
      </div>
      <Paragraph>
        Hello {studentName}, your enrollment for <strong>{term}</strong> has been
        successfully recorded. Please review the details below.
      </Paragraph>

      <Section
        style={{
          backgroundColor: theme.color.surface,
          borderRadius: theme.radius.card,
          padding: theme.space.lg,
          marginBottom: theme.space.lg,
        }}
      >
        <InfoRow label="Student Name" value={studentName} />
        <InfoRow label="Student No." value={studentNo} />
        <InfoRow label="Program" value={program} />
        <InfoRow label="Term" value={term} />
      </Section>

      <SectionTitle>Enrolled Courses</SectionTitle>
      {courses.map((c) => (
        <Section
          key={c.code}
          style={{
            borderBottom: `1px solid ${theme.color.divider}`,
            paddingBottom: theme.space.sm,
            marginBottom: theme.space.sm,
          }}
        >
          <InfoRow label={c.code} value={c.title} />
          <InfoRow label="Units" value={String(c.units)} />
          <InfoRow label="Schedule" value={c.schedule} />
        </Section>
      ))}
      <Paragraph>
        <strong>Total units: {totalUnits}</strong>
      </Paragraph>

      <Hr style={{ borderColor: theme.color.divider, margin: `${theme.space.lg} 0` }} />
      <Paragraph>
        Keep this email for your records. You may view your full schedule and
        download your registration form from the student portal.
      </Paragraph>
      <PrimaryButton href={portalUrl}>Open Student Portal</PrimaryButton>
      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          marginTop: theme.space.lg,
        }}
      >
        If any detail is incorrect, contact the Office of the University
        Registrar within five (5) working days.
      </p>
    </Layout>
  );
}

export function text(props: Partial<EnrollmentConfirmationProps> = {}): string {
  const p = { ...sample, ...props };
  const totalUnits = p.courses.reduce((s, c) => s + c.units, 0);
  const lines = p.courses.map(
    (c) => `  - ${c.code} | ${c.title} | ${c.units} units | ${c.schedule}`,
  );
  return [
    "UNIVERSITY OF MAKATI — ENROLLMENT CONFIRMATION",
    "",
    `Hello ${p.studentName},`,
    `Your enrollment for ${p.term} has been successfully recorded.`,
    "",
    `Student Name: ${p.studentName}`,
    `Student No.:  ${p.studentNo}`,
    `Program:      ${p.program}`,
    `Term:         ${p.term}`,
    "",
    "Enrolled Courses:",
    ...lines,
    "",
    `Total units: ${totalUnits}`,
    "",
    `Open the student portal: ${p.portalUrl}`,
    "",
    "If any detail is incorrect, contact the Office of the University Registrar within five (5) working days.",
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
    "© 2025 University of Makati. All rights reserved.",
  ].join("\n");
}

export default EnrollmentConfirmation;

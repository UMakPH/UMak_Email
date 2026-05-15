import * as React from "react";
import { Button as REButton, Row, Column, Text } from "@react-email/components";
import { theme, typeStyle } from "../theme.js";

/**
 * Primary CTA — brand navy. Use at most one per email view (brand rule 4).
 */
export function PrimaryButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <REButton
      href={href}
      style={{
        backgroundColor: theme.color.primary,
        color: theme.color.textOnPrimary,
        ...typeStyle("label-lg"),
        textDecoration: "none",
        borderRadius: theme.radius.button,
        padding: `${theme.space.md} ${theme.space.xl}`,
        display: "inline-block",
        textTransform: "uppercase",
      }}
    >
      {children}
    </REButton>
  );
}

/**
 * Restricted yellow accent badge. `secondary #f5ec3a` is allowed ONLY as a
 * small accent badge or single highest-priority CTA (brand rule 3) — never
 * as a background for text-heavy areas.
 */
export function AccentBadge({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <span
      style={{
        backgroundColor: theme.color.secondary,
        color: theme.color.textOnSecondary,
        ...typeStyle("label-sm"),
        borderRadius: theme.radius.badge,
        padding: `${theme.space.xs} ${theme.space.sm}`,
        display: "inline-block",
        textTransform: "uppercase",
      }}
    >
      {children}
    </span>
  );
}

/** Label/value line used in receipts and confirmations. */
export function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}): React.JSX.Element {
  return (
    <Row style={{ marginBottom: theme.space.sm }}>
      <Column style={{ width: "45%", verticalAlign: "top" }}>
        <Text
          style={{
            ...typeStyle("label-md"),
            color: theme.color.textSecondary,
            margin: "0",
            textTransform: "uppercase",
          }}
        >
          {label}
        </Text>
      </Column>
      <Column style={{ width: "55%", verticalAlign: "top" }}>
        <Text
          style={{
            ...typeStyle("body-sm"),
            color: theme.color.textPrimary,
            margin: "0",
            fontWeight: 600,
          }}
        >
          {value}
        </Text>
      </Column>
    </Row>
  );
}

export function Paragraph({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <Text
      style={{
        ...typeStyle("body-md"),
        color: theme.color.textPrimary,
        margin: `0 0 ${theme.space.md} 0`,
      }}
    >
      {children}
    </Text>
  );
}

export function SectionTitle({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <Text
      style={{
        ...typeStyle("headline-sm"),
        color: theme.color.primary,
        margin: `${theme.space.lg} 0 ${theme.space.sm} 0`,
      }}
    >
      {children}
    </Text>
  );
}

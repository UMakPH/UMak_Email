import * as React from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { theme, typeStyle, copyright } from "../theme.js";

export interface LayoutProps {
  /** Inbox preview text (hidden preheader). */
  preview: string;
  /** Masthead title shown on the navy banner. */
  heading: string;
  /**
   * When true, renders the full registered-trademark notice in the footer.
   * Required for all public-facing templates (brand rule 12).
   */
  publicFacing?: boolean;
  children: React.ReactNode;
}

/**
 * Shared UMak email shell. Solid `#111c4e` masthead (brand rule 2/8 — never
 * white, no gradient). Every color/spacing value resolves from
 * `@umak/design-tokens` via `theme`.
 */
export function Layout({
  preview,
  heading,
  publicFacing = false,
  children,
}: LayoutProps): React.JSX.Element {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          margin: "0",
          padding: theme.space.lg,
          backgroundColor: theme.color.surface,
          fontFamily: theme.font.family,
        }}
      >
        <Container
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            backgroundColor: theme.color.neutral,
            borderRadius: theme.radius.card,
            overflow: "hidden",
            border: `1px solid ${theme.color.border}`,
          }}
        >
          {/* Masthead — solid brand navy, never white. */}
          <Section
            style={{
              backgroundColor: theme.color.primary,
              padding: `${theme.space.lg} ${theme.space.xl}`,
            }}
          >
            <Text
              style={{
                ...typeStyle("label-md"),
                color: theme.color.textOnPrimary,
                margin: "0",
                textTransform: "uppercase",
                opacity: 0.85,
              }}
            >
              University of Makati
            </Text>
            <Text
              style={{
                ...typeStyle("headline-sm"),
                color: theme.color.textOnPrimary,
                margin: `${theme.space.xs} 0 0 0`,
              }}
            >
              {heading}
            </Text>
          </Section>

          {/* Body */}
          <Section
            style={{
              padding: `${theme.space.xl} ${theme.space.xl}`,
            }}
          >
            {children}
          </Section>

          {/* Footer */}
          <Hr
            style={{
              borderColor: theme.color.divider,
              margin: "0",
            }}
          />
          <Section
            style={{
              padding: `${theme.space.lg} ${theme.space.xl}`,
              backgroundColor: theme.color.surface,
            }}
          >
            <Text
              style={{
                ...typeStyle("body-sm"),
                color: theme.color.textSecondary,
                margin: "0",
              }}
            >
              Center for Integrated Communications (CIC) · University of Makati
            </Text>
            <Text
              style={{
                ...typeStyle("body-sm"),
                color: theme.color.textMuted,
                margin: `${theme.space.xs} 0 0 0`,
              }}
            >
              {copyright.short}
            </Text>
            {publicFacing ? (
              <Text
                style={{
                  ...typeStyle("label-sm"),
                  color: theme.color.textMuted,
                  margin: `${theme.space.sm} 0 0 0`,
                  textTransform: "none",
                  letterSpacing: "normal",
                  fontWeight: 400,
                }}
              >
                {copyright.notice}
              </Text>
            ) : null}
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

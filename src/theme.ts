/**
 * Centralized email theme — every visual value here is resolved from
 * `@umak/design-tokens` (the Wave 0 API lock). No brand hex is authored
 * in this repo. Templates import `theme` only; they never hardcode colors.
 *
 * Email clients have weak CSS support, so all of these are consumed as
 * inline `style` objects in the templates (no CSS variables, no <style>).
 */
import { colors, spacing, rounded, typography, fonts, brand } from "@umak/design-tokens";

/** Metropolis is the only on-screen UI typeface (brand rule 5). */
const uiFontStack = fonts.ui.stack.join(", ");

export const theme = {
  /** Brand palette — resolved hex strings from the locked token package. */
  color: {
    primary: colors.primary,
    primary80: colors["primary-80"],
    secondary: colors.secondary,
    tertiary: colors.tertiary,
    neutral: colors.neutral,
    surface: colors.surface,
    surfaceVariant: colors["surface-variant"],
    border: colors.border,
    divider: colors.divider,
    textPrimary: colors["text-primary"],
    textSecondary: colors["text-secondary"],
    textMuted: colors["text-muted"],
    textOnPrimary: colors["text-on-primary"],
    textOnSecondary: colors["text-on-secondary"],
    success: colors.success,
    successLight: colors["success-light"],
    error: colors.error,
    warning: colors.warning,
  },
  space: {
    xs: spacing.xs,
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg,
    xl: spacing.xl,
    "2xl": spacing["2xl"],
  },
  radius: {
    button: rounded.md,
    card: rounded.lg,
    badge: rounded.full,
  },
  font: {
    family: uiFontStack,
  },
  type: typography,
} as const;

/**
 * Build an inline style object for a typography token from the locked
 * `typography` map. We force the Metropolis-led UI stack (the token's
 * fontFamily is the bare family name) for email-client safety.
 */
export function typeStyle(token: keyof typeof typography): {
  fontFamily: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing?: string;
} {
  const t = typography[token];
  return {
    fontFamily: theme.font.family,
    fontSize: t.fontSize,
    fontWeight: t.fontWeight,
    lineHeight: t.lineHeight,
    ...("letterSpacing" in t ? { letterSpacing: t.letterSpacing as string } : {}),
  };
}

/** Verbatim UMak copyright + trademark notice from the locked token package. */
export const copyright = {
  short: brand["copyright-short"],
  notice: brand["copyright-notice"],
  contactEmail: brand["contact-email"],
  brandGuideUrl: brand["brand-guide-url"],
};

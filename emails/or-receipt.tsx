import * as React from "react";
import { Section, Hr, Row, Column, Text } from "@react-email/components";
import { Layout } from "../src/components/Layout.js";
import { Paragraph, InfoRow, SectionTitle } from "../src/components/Ui.js";
import { theme, typeStyle } from "../src/theme.js";

export interface ReceiptLineItem {
  description: string;
  amount: number;
}

export interface OrReceiptProps {
  orNumber: string;
  payorName: string;
  studentNo: string;
  datePaid: string;
  paymentMethod: string;
  items: ReceiptLineItem[];
  currency: string;
}

const sample: OrReceiptProps = {
  orNumber: "OR-2025-0098231",
  payorName: "Juan Dela Cruz",
  studentNo: "2024-00123",
  datePaid: "15 May 2026",
  paymentMethod: "GCash",
  currency: "PHP",
  items: [
    { description: "Tuition Fee — 9 units", amount: 13500.0 },
    { description: "Miscellaneous Fee", amount: 3200.0 },
    { description: "Laboratory Fee", amount: 1500.0 },
  ],
};

function peso(n: number, currency: string): string {
  return `${currency} ${n.toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function OrReceipt({
  orNumber = sample.orNumber,
  payorName = sample.payorName,
  studentNo = sample.studentNo,
  datePaid = sample.datePaid,
  paymentMethod = sample.paymentMethod,
  items = sample.items,
  currency = sample.currency,
}: Partial<OrReceiptProps> = {}): React.JSX.Element {
  const total = items.reduce((s, i) => s + i.amount, 0);
  return (
    <Layout
      preview={`Official Receipt ${orNumber}`}
      heading="Official Receipt"
      publicFacing
    >
      <Paragraph>
        This is your official receipt of payment to the University of Makati.
        Please retain this document for your records.
      </Paragraph>

      <Section
        style={{
          backgroundColor: theme.color.surface,
          borderRadius: theme.radius.card,
          padding: theme.space.lg,
          marginBottom: theme.space.lg,
        }}
      >
        <InfoRow label="O.R. Number" value={orNumber} />
        <InfoRow label="Payor" value={payorName} />
        <InfoRow label="Student No." value={studentNo} />
        <InfoRow label="Date Paid" value={datePaid} />
        <InfoRow label="Payment Method" value={paymentMethod} />
      </Section>

      <SectionTitle>Particulars</SectionTitle>
      {items.map((it) => (
        <Row key={it.description} style={{ marginBottom: theme.space.sm }}>
          <Column style={{ width: "65%" }}>
            <Text
              style={{
                ...typeStyle("body-sm"),
                color: theme.color.textPrimary,
                margin: "0",
              }}
            >
              {it.description}
            </Text>
          </Column>
          <Column style={{ width: "35%", textAlign: "right" }}>
            <Text
              style={{
                ...typeStyle("body-sm"),
                color: theme.color.textPrimary,
                margin: "0",
                fontWeight: 600,
              }}
            >
              {peso(it.amount, currency)}
            </Text>
          </Column>
        </Row>
      ))}

      <Hr style={{ borderColor: theme.color.border, margin: `${theme.space.md} 0` }} />
      <Row>
        <Column style={{ width: "65%" }}>
          <Text
            style={{
              ...typeStyle("label-lg"),
              color: theme.color.primary,
              margin: "0",
              textTransform: "uppercase",
            }}
          >
            Total Amount Paid
          </Text>
        </Column>
        <Column style={{ width: "35%", textAlign: "right" }}>
          <Text
            style={{
              ...typeStyle("headline-sm"),
              color: theme.color.primary,
              margin: "0",
            }}
          >
            {peso(total, currency)}
          </Text>
        </Column>
      </Row>

      <p
        style={{
          ...typeStyle("body-sm"),
          color: theme.color.textMuted,
          marginTop: theme.space.lg,
        }}
      >
        This receipt is system-generated and valid without a signature. For
        printed/sealed copies, present this O.R. number at the Cashier's Office.
      </p>
    </Layout>
  );
}

export function text(props: Partial<OrReceiptProps> = {}): string {
  const p = { ...sample, ...props };
  const total = p.items.reduce((s, i) => s + i.amount, 0);
  const lines = p.items.map(
    (i) => `  ${i.description} .......... ${peso(i.amount, p.currency)}`,
  );
  return [
    "UNIVERSITY OF MAKATI — OFFICIAL RECEIPT",
    "",
    `O.R. Number:    ${p.orNumber}`,
    `Payor:          ${p.payorName}`,
    `Student No.:    ${p.studentNo}`,
    `Date Paid:      ${p.datePaid}`,
    `Payment Method: ${p.paymentMethod}`,
    "",
    "Particulars:",
    ...lines,
    "",
    `TOTAL AMOUNT PAID: ${peso(total, p.currency)}`,
    "",
    "This receipt is system-generated and valid without a signature.",
    "For printed/sealed copies, present this O.R. number at the Cashier's Office.",
    "",
    "Center for Integrated Communications (CIC) · University of Makati",
    "© 2025 University of Makati. All rights reserved.",
  ].join("\n");
}

export default OrReceipt;

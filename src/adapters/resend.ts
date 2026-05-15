import type { SendEmail, SendEmailParams, SendEmailResult } from "./types.js";

export type { SendEmailParams, SendEmailResult } from "./types.js";

export interface ResendAdapterOptions {
  /** Resend API key. Defaults to `process.env.RESEND_API_KEY`. */
  apiKey?: string;
}

interface ResendClient {
  emails: {
    send: (payload: {
      from: string;
      to: string[];
      subject: string;
      html: string;
      text: string;
      replyTo?: string;
      cc?: string[];
      bcc?: string[];
    }) => Promise<{
      data: { id: string } | null;
      error: { name: string; message: string } | null;
    }>;
  };
}

function toArray(v: string | string[] | undefined): string[] | undefined {
  if (v === undefined) return undefined;
  return Array.isArray(v) ? v : [v];
}

/**
 * Create a Resend-backed `send()`. `resend` is an optional peer dependency —
 * it is imported lazily so consumers that use another provider don't need it.
 */
export function createResendAdapter(
  options: ResendAdapterOptions = {},
): { send: SendEmail } {
  const apiKey = options.apiKey ?? process.env.RESEND_API_KEY;

  const send: SendEmail = async (
    params: SendEmailParams,
  ): Promise<SendEmailResult> => {
    if (!apiKey) {
      throw new Error(
        "[@umak/email/resend] Missing API key. Pass { apiKey } or set RESEND_API_KEY.",
      );
    }
    // `resend` is an optional peer dependency; typed loosely so the public
    // d.ts build does not require the SDK to be installed.
    const mod: { Resend: new (key: string) => ResendClient } = await import(
      "resend" as string
    );
    const client = new mod.Resend(apiKey);
    const { data, error } = await client.emails.send({
      from: params.from,
      to: toArray(params.to)!,
      subject: params.subject,
      html: params.html,
      text: params.text,
      replyTo: params.replyTo,
      cc: toArray(params.cc),
      bcc: toArray(params.bcc),
    });
    if (error) {
      throw new Error(`[@umak/email/resend] ${error.name}: ${error.message}`);
    }
    return { id: data?.id ?? null, provider: "resend" };
  };

  return { send };
}

export type { SendEmail };

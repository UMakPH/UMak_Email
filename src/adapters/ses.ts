import type { SendEmail, SendEmailParams, SendEmailResult } from "./types.js";

export type { SendEmailParams, SendEmailResult } from "./types.js";

export interface SesAdapterOptions {
  /** AWS region, e.g. "ap-southeast-1". Defaults to `process.env.AWS_REGION`. */
  region?: string;
}

interface SesSendInput {
  Source: string;
  Destination: {
    ToAddresses: string[];
    CcAddresses: string[];
    BccAddresses: string[];
  };
  ReplyToAddresses?: string[];
  Message: {
    Subject: { Data: string; Charset: string };
    Body: {
      Html: { Data: string; Charset: string };
      Text: { Data: string; Charset: string };
    };
  };
}

interface SesModule {
  SESClient: new (cfg: { region: string }) => {
    send: (cmd: unknown) => Promise<{ MessageId?: string }>;
  };
  SendEmailCommand: new (input: SesSendInput) => unknown;
}

function toArray(v: string | string[] | undefined): string[] {
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

/**
 * Create an AWS SES-backed `send()` using SESv2 SendEmail.
 * `@aws-sdk/client-ses` is an optional peer dependency, imported lazily.
 */
export function createSesAdapter(
  options: SesAdapterOptions = {},
): { send: SendEmail } {
  const region = options.region ?? process.env.AWS_REGION;

  const send: SendEmail = async (
    params: SendEmailParams,
  ): Promise<SendEmailResult> => {
    if (!region) {
      throw new Error(
        "[@umak/email/ses] Missing region. Pass { region } or set AWS_REGION.",
      );
    }
    // `@aws-sdk/client-ses` is an optional peer dependency; typed loosely so
    // the public d.ts build does not require the SDK to be installed.
    const { SESClient, SendEmailCommand }: SesModule = await import(
      "@aws-sdk/client-ses" as string
    );
    const client = new SESClient({ region });
    const res = await client.send(
      new SendEmailCommand({
        Source: params.from,
        Destination: {
          ToAddresses: toArray(params.to),
          CcAddresses: toArray(params.cc),
          BccAddresses: toArray(params.bcc),
        },
        ReplyToAddresses: params.replyTo ? [params.replyTo] : undefined,
        Message: {
          Subject: { Data: params.subject, Charset: "UTF-8" },
          Body: {
            Html: { Data: params.html, Charset: "UTF-8" },
            Text: { Data: params.text, Charset: "UTF-8" },
          },
        },
      }),
    );
    return { id: res.MessageId ?? null, provider: "ses" };
  };

  return { send };
}

export type { SendEmail };

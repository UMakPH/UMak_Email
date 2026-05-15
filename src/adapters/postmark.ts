import type { SendEmail, SendEmailParams, SendEmailResult } from "./types.js";

export type { SendEmailParams, SendEmailResult } from "./types.js";

export interface PostmarkAdapterOptions {
  /** Postmark server token. Defaults to `process.env.POSTMARK_SERVER_TOKEN`. */
  serverToken?: string;
  /** Optional Postmark message stream (defaults to "outbound"). */
  messageStream?: string;
}

interface PostmarkServerClient {
  sendEmail: (payload: {
    From: string;
    To: string;
    Cc?: string;
    Bcc?: string;
    ReplyTo?: string;
    Subject: string;
    HtmlBody: string;
    TextBody: string;
    MessageStream: string;
  }) => Promise<{ MessageID?: string }>;
}

function joinList(v: string | string[] | undefined): string | undefined {
  if (v === undefined) return undefined;
  return Array.isArray(v) ? v.join(",") : v;
}

/**
 * Create a Postmark-backed `send()`. `postmark` is an optional peer
 * dependency, imported lazily.
 */
export function createPostmarkAdapter(
  options: PostmarkAdapterOptions = {},
): { send: SendEmail } {
  const serverToken =
    options.serverToken ?? process.env.POSTMARK_SERVER_TOKEN;
  const messageStream = options.messageStream ?? "outbound";

  const send: SendEmail = async (
    params: SendEmailParams,
  ): Promise<SendEmailResult> => {
    if (!serverToken) {
      throw new Error(
        "[@umak/email/postmark] Missing server token. Pass { serverToken } or set POSTMARK_SERVER_TOKEN.",
      );
    }
    // `postmark` is an optional peer dependency; typed loosely so the public
    // d.ts build does not require the SDK to be installed.
    const mod: { ServerClient: new (token: string) => PostmarkServerClient } =
      await import("postmark" as string);
    const client = new mod.ServerClient(serverToken);
    const res = await client.sendEmail({
      From: params.from,
      To: joinList(params.to)!,
      Cc: joinList(params.cc),
      Bcc: joinList(params.bcc),
      ReplyTo: params.replyTo,
      Subject: params.subject,
      HtmlBody: params.html,
      TextBody: params.text,
      MessageStream: messageStream,
    });
    return { id: res.MessageID ?? null, provider: "postmark" };
  };

  return { send };
}

export type { SendEmail };

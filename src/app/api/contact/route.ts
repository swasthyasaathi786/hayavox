import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DESTINATION_EMAIL =
  process.env.HAYAVOX_INBOX_EMAIL?.trim() || "hayavox.official@yahoo.com";

async function sendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    subject: string;
    text: string;
    reply_to?: string;
  }
) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || res.statusText);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const rawTopic = String(body?.mode ?? body?.topic ?? "").trim().toLowerCase();
    const isSubscribe =
      rawTopic === "subscribe" || rawTopic.includes("newsletter");

    const name = String(body?.name ?? "").trim() || "HayaVox Visitor";
    const email = String(body?.email ?? "").trim().toLowerCase();
    const message = String(body?.message ?? "").trim();

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet (RESEND_API_KEY missing). Add RESEND_API_KEY in Vercel Environment Variables to deliver messages to hayavox.official@yahoo.com.",
        },
        { status: 503 }
      );
    }

    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      process.env.HAYAVOX_FROM_EMAIL?.trim() ||
      "HayaVox <onboarding@resend.dev>";

    if (isSubscribe) {
      // 1. Thank-you & confirmation email to the subscriber
      await sendEmail(apiKey, {
        from: fromAddress,
        to: [email],
        subject: "Thanks for subscribing to HayaVox",
        text: [
          "Hi,",
          "",
          "Thanks for subscribing to HayaVox — your medical identity when your voice is absent.",
          "",
          "You'll receive updates on new HayaVox kits, features, and announcements.",
          "If you have any questions, queries, or doubts, just reply to this email.",
          "",
          "— Team HayaVox",
        ].join("\n"),
      });

      // 2. Notification to your inbox
      await sendEmail(apiKey, {
        from: fromAddress,
        to: [DESTINATION_EMAIL],
        reply_to: email,
        subject: `[HayaVox Subscribe] New subscriber: ${email}`,
        text: `New subscriber email: ${email}`,
      });

      return NextResponse.json({
        ok: true,
        message: "Subscribed! Check your inbox for a thank-you email.",
      });
    }

    // Contact Us (Question / Doubt / Feedback / Query)
    if (message.length < 3) {
      return NextResponse.json(
        { error: "Please enter your message." },
        { status: 400 }
      );
    }

    const topicLabel = String(body?.topic ?? "Query").trim();

    await sendEmail(apiKey, {
      from: fromAddress,
      to: [DESTINATION_EMAIL],
      reply_to: email,
      subject: `[HayaVox ${topicLabel}] from ${name}`,
      text: [
        `Type: ${topicLabel}`,
        `From: ${name}`,
        `Reply Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({
      ok: true,
      message: "Message sent! We'll get back to you soon.",
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err?.message || "Unable to send email right now." },
      { status: 500 }
    );
  }
}

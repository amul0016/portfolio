import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !message.trim() ||
      !EMAIL_RE.test(email)
    ) {
      return NextResponse.json(
        { ok: false, error: "Invalid submission." },
        { status: 400 }
      );
    }

    // NOTE: This route currently validates and logs the submission only.
    // To actually deliver emails, wire this up to a provider such as
    // Resend, SendGrid, or Nodemailer + SMTP, using environment variables
    // for credentials (never hardcode secrets).
    //
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "portfolio@yourdomain.com",
    //   to: "dhoteamul@gmail.com",
    //   subject: `New message from ${name}`,
    //   text: message,
    //   replyTo: email,
    // });

    console.log("New contact form submission:", { name, email, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request." },
      { status: 500 }
    );
  }
}

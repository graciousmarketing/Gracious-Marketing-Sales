import { Resend } from "resend";

export const runtime = "nodejs";

const recipient = "sam.humangrp@gmail.com";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const company = String(body.company ?? "").trim();
    const website = String(body.website ?? "").trim();
    const help = String(body.help ?? "").trim();

    if (!name || !email || !company || !help) {
      return Response.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing");

      return Response.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Gracious Marketing <info@sales.graciousmarketing.com>",
      to: [recipient],
      replyTo: email,
      subject: `New growth review request from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Website: ${website || "Not provided"}`,
        "",
        "What they need help with:",
        help,
      ].join("\n"),
    });

    if (error) {
      console.error("[GROWTH REVIEW RESEND ERROR]", error);

      return Response.json(
        { error: "We could not send your request. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("[GROWTH REVIEW ERROR]", error);

    return Response.json(
      { error: "An unexpected server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
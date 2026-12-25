import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectToDatabase } from "@/lib/db/mongodb";
import { Message } from "@/lib/models";
import {
  checkContactRateLimit,
  deliverContactMessage,
  sanitizeHeaderName,
  sanitizeSubject,
  validateContactInput,
} from "@/lib/contact";

export const dynamic = "force-dynamic";

function clientIdentifier(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return ip;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const validation = validateContactInput(body);
  if (!validation.ok || !validation.value) {
    const firstError = Object.values(validation.errors)[0] || "Invalid submission.";
    return NextResponse.json({ error: firstError }, { status: 400 });
  }
  const value = validation.value;

  const allowed = await checkContactRateLimit(clientIdentifier(req));
  if (!allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a while and try again." },
      { status: 429 }
    );
  }

  const result = await deliverContactMessage(value, {
    save: async (v) => {
      const conn = await connectToDatabase();
      if (!conn) throw new Error("MongoDB is not configured");
      await Message.create({
        name: v.name,
        email: v.email,
        subject: v.subject || "Portfolio Contact",
        message: v.message,
        read: false,
      });
    },
    sendEmail: async (v) => {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        throw new Error("SMTP is not configured");
      }
      const port = Number(process.env.SMTP_PORT) || 465;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: `"${sanitizeHeaderName(v.name)}" <${process.env.SMTP_USER}>`,
        replyTo: v.email,
        to: process.env.CONTACT_NOTIFICATION_EMAIL || process.env.SMTP_USER,
        subject: sanitizeSubject(v.subject) || `New message from ${sanitizeHeaderName(v.name)}`,
        text: `Name: ${v.name}\nEmail: ${v.email}\n\nMessage:\n${v.message}`,
      });
    },
  });

  if (!result.success) {
    return NextResponse.json(
      { error: "Your message could not be sent. Please try again or email me directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true, message: "Message received successfully." });
}

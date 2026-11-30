import type { Handler } from "@netlify/functions";
import nodemailer from "nodemailer";

function json(statusCode: number, payload: { error: string } | { ok: true }) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
}

function readField(fields: unknown, key: string) {
  if (typeof fields !== "object" || fields === null || !(key in fields)) return "";
  const value = (fields as Record<string, unknown>)[key];
  return typeof value === "string" ? value.trim() : "";
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { ...json(405, { error: "Use POST to send a message." }), headers: {
      "Content-Type": "application/json",
      Allow: "POST",
    } };
  }
  if (event.headers["content-type"]?.split(";")[0] !== "application/json") {
    return json(415, { error: "Expected a JSON request." });
  }

  let fields: unknown;
  try {
    fields = JSON.parse(event.body ?? "");
  } catch {
    return json(400, { error: "Expected a valid JSON request." });
  }

  const name = readField(fields, "name");
  const email = readField(fields, "email");
  const message = readField(fields, "message");

  if (
    !name || name.length > 120 ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || email.length > 254 ||
    !message || message.length > 5000
  ) {
    return json(400, { error: "Enter your name, a valid email address, and a message." });
  }

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    return json(503, { error: "Email delivery is unavailable." });
  }

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: SMTP_USER,
      to: CONTACT_TO,
      replyTo: { name, address: email },
      subject: "Portfolio inquiry",
      text: `${message}\n\nFrom: ${name}\nEmail: ${email}`,
    });
    return json(200, { ok: true });
  } catch {
    return json(502, { error: "Your message couldn’t be sent. Please try again." });
  }
};

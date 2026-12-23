// server.ts
import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// src/lib/contactValidation.ts
var ALLOWED_ENQUIRY_CATEGORIES = [
  "Software Development",
  "Website Development",
  "SaaS Partnerships",
  "Business Collaboration",
  "Employment Opportunities",
  "Technology Consulting",
  "General Enquiry"
];
function sanitizeText(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}
function sanitizeSingleLine(value, maxLength) {
  return sanitizeText(value, maxLength).replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ");
}
function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email);
}
function validateContactSubmission(raw) {
  const input = raw && typeof raw === "object" ? raw : {};
  const honeypot = typeof input.website === "string" ? input.website.trim() : "";
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true, errors: {} };
  }
  const fullName = sanitizeSingleLine(input.fullName, 120);
  const email = sanitizeSingleLine(input.email, 254).toLowerCase();
  const phone = sanitizeSingleLine(input.phone ?? "", 40);
  const category = sanitizeSingleLine(input.category, 80);
  const subject = sanitizeSingleLine(input.subject, 160);
  const message = sanitizeText(input.message, 4e3);
  const errors = {};
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (phone && !/^[+\d()\s-]{6,30}$/.test(phone)) {
    errors.phone = "Please enter a valid phone number or leave this field blank.";
  }
  if (!ALLOWED_ENQUIRY_CATEGORIES.includes(category)) {
    errors.category = "Please choose an enquiry category from the list.";
  }
  if (subject.length < 3) {
    errors.subject = "Please provide a brief subject (at least 3 characters).";
  }
  if (message.length < 15) {
    errors.message = "Please enter a message of at least 15 characters.";
  }
  if (Object.keys(errors).length > 0) {
    return { valid: false, isSpam: false, errors };
  }
  return {
    valid: true,
    isSpam: false,
    errors: {},
    data: {
      fullName,
      email,
      phone,
      category,
      subject,
      message
    }
  };
}
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// src/lib/sendContactEmail.ts
import nodemailer from "nodemailer";
async function sendContactEmail(data) {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;
  if (!gmailUser || !gmailAppPassword || !toEmail) {
    return { status: "not_configured" };
  }
  const { fullName, email, phone, category, subject, message } = data;
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword
    }
  });
  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
      <h2 style="color: #064E3B;">New Portfolio Enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
      <p><strong>Category:</strong> ${escapeHtml(category)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `;
  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio \xB7 ${category}] ${subject}`,
      html: htmlBody,
      text: `Name: ${fullName}
Email: ${email}
Phone: ${phone || "Not provided"}
Category: ${category}
Subject: ${subject}

${message}`
    });
    return { status: "sent" };
  } catch {
    return { status: "failed" };
  }
}

// src/utils/rateLimit.ts
var SlidingWindowRateLimiter = class {
  constructor(maxRequests = 5, windowMs = 10 * 60 * 1e3) {
    this.store = /* @__PURE__ */ new Map();
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }
  check(key, now = Date.now()) {
    const safeKey = key || "unknown";
    const entry = this.store.get(safeKey) ?? { timestamps: [] };
    const cutoff = now - this.windowMs;
    const recent = entry.timestamps.filter((ts) => ts > cutoff);
    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1e3));
      this.store.set(safeKey, { timestamps: recent });
      return { allowed: false, retryAfterSec };
    }
    recent.push(now);
    this.store.set(safeKey, { timestamps: recent });
    if (this.store.size > 500) {
      for (const [k, v] of this.store.entries()) {
        if (v.timestamps.every((ts) => ts <= cutoff)) {
          this.store.delete(k);
        }
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  }
};

// server.ts
dotenv.config();
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var projectRoot = fs.existsSync(path.resolve(__dirname, "dist")) ? __dirname : path.resolve(__dirname, "..");
var app = express();
var PORT = Number(process.env.PORT) || 3e3;
var isProduction = process.env.NODE_ENV === "production";
app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
app.use(express.json({ limit: "32kb" }));
var contactLimiter = new SlidingWindowRateLimiter(5, 10 * 60 * 1e3);
app.post("/api/contact", async (req, res) => {
  const clientIp = req.ip || req.socket.remoteAddress || "unknown";
  const rate = contactLimiter.check(clientIp);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec));
    res.status(429).json({
      error: `Too many enquiries submitted recently. Please wait ${rate.retryAfterSec} seconds and try again.`
    });
    return;
  }
  const validation = validateContactSubmission(req.body);
  if (validation.isSpam) {
    res.status(400).json({ error: "Unable to process submission." });
    return;
  }
  if (!validation.valid || !validation.data) {
    res.status(400).json({
      error: "Please check your form entries and try again.",
      errors: validation.errors
    });
    return;
  }
  const result = await sendContactEmail(validation.data);
  if (result.status === "not_configured") {
    res.status(503).json({
      code: "EMAIL_PROVIDER_NOT_CONFIGURED",
      error: "Your enquiry passed validation, but Gmail SMTP is not configured on this server yet. Set GMAIL_USER and GMAIL_APP_PASSWORD (and optionally CONTACT_TO_EMAIL) in environment variables to enable live delivery."
    });
    return;
  }
  if (result.status === "failed") {
    res.status(502).json({
      error: "Unable to deliver your message through Gmail SMTP. Please verify your account credentials and try again later."
    });
    return;
  }
  res.status(200).json({
    success: true,
    message: "Your message has been delivered successfully. Thank you for reaching out."
  });
});
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(projectRoot, "dist");
    app.use(express.static(distPath, { maxAge: "1d" }));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});

import nodemailer from 'nodemailer';
import { escapeHtml, type SanitizedContactSubmission } from './contactValidation';

export type SendContactEmailResult =
  | { status: 'sent' }
  | { status: 'not_configured' }
  | { status: 'failed' };

/**
 * Sends a validated, sanitized portfolio enquiry via Gmail SMTP using an App Password.
 * Credentials are read strictly from server-side environment variables:
 * - GMAIL_USER (e.g. your Gmail address)
 * - GMAIL_APP_PASSWORD (16-character Google App Password)
 * - CONTACT_TO_EMAIL (optional; defaults to GMAIL_USER)
 */
export async function sendContactEmail(
  data: SanitizedContactSubmission,
): Promise<SendContactEmailResult> {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || gmailUser;

  if (!gmailUser || !gmailAppPassword || !toEmail) {
    return { status: 'not_configured' };
  }

  const { fullName, email, phone, category, subject, message } = data;

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.5;">
      <h2 style="color: #064E3B;">New Portfolio Enquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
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
      subject: `[Portfolio · ${category}] ${subject}`,
      html: htmlBody,
      text: `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nCategory: ${category}\nSubject: ${subject}\n\n${message}`,
    });
    return { status: 'sent' };
  } catch {
    return { status: 'failed' };
  }
}

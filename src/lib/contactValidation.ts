import type { EnquiryCategory } from '../types/portfolio';

export const ALLOWED_ENQUIRY_CATEGORIES: readonly EnquiryCategory[] = [
  'Software Development',
  'Website Development',
  'SaaS Partnerships',
  'Business Collaboration',
  'Employment Opportunities',
  'Technology Consulting',
  'General Enquiry',
];

export interface ContactSubmissionInput {
  fullName: string;
  email: string;
  phone?: string;
  category: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field (must stay empty)
}

export interface SanitizedContactSubmission {
  fullName: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: Record<string, string>;
  data?: SanitizedContactSubmission;
}

/**
 * Strips control characters, HTML angle brackets, and excess whitespace so
 * untrusted contact payloads cannot inject headers or markup.
 */
export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Strips CR/LF characters to prevent email header injection.
 */
export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  return sanitizeText(value, maxLength).replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ');
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email);
}

export function isSafeExternalUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validateContactSubmission(raw: unknown): ContactValidationResult {
  const input = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;

  // Honeypot check: bots often fill hidden "website" field
  const honeypot = typeof input.website === 'string' ? input.website.trim() : '';
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true, errors: {} };
  }

  const fullName = sanitizeSingleLine(input.fullName, 120);
  const email = sanitizeSingleLine(input.email, 254).toLowerCase();
  const phone = sanitizeSingleLine(input.phone ?? '', 40);
  const category = sanitizeSingleLine(input.category, 80);
  const subject = sanitizeSingleLine(input.subject, 160);
  const message = sanitizeText(input.message, 4000);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (phone && !/^[+\d()\s-]{6,30}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  if (!ALLOWED_ENQUIRY_CATEGORIES.includes(category as EnquiryCategory)) {
    errors.category = 'Please choose an enquiry category from the list.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }

  if (message.length < 15) {
    errors.message = 'Please enter a message of at least 15 characters.';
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
      category: category as EnquiryCategory,
      subject,
      message,
    },
  };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

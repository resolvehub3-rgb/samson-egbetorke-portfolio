import assert from 'node:assert/strict';
import test from 'node:test';
import {
  escapeHtml,
  isSafeExternalUrl,
  isValidEmail,
  sanitizeSingleLine,
  validateContactSubmission,
} from './contactValidation';

test('validates a complete legitimate enquiry', () => {
  const result = validateContactSubmission({
    fullName: 'Ada Mensah',
    email: 'ada@example.com',
    phone: '+233 24 000 0000',
    category: 'Software Development',
    subject: 'Custom SaaS inquiry',
    message: 'We would like to discuss scoping a custom business management platform.',
  });

  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.equal(result.data?.email, 'ada@example.com');
});

test('flags honeypot submissions as spam', () => {
  const result = validateContactSubmission({
    fullName: 'Bot User',
    email: 'bot@example.com',
    category: 'General Enquiry',
    subject: 'Spam offer',
    message: 'This is a long enough spam message with honeypot filled.',
    website: 'http://spam.invalid',
  });

  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('rejects missing fields and invalid categories', () => {
  const result = validateContactSubmission({
    fullName: 'A',
    email: 'invalid-email',
    phone: 'abc',
    category: 'Unknown Category',
    subject: 'Hi',
    message: 'Short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.category);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('sanitizes CR/LF header injection and escapes HTML', () => {
  assert.equal(sanitizeSingleLine('Hello\r\nBcc: evil@example.com', 80), 'Hello Bcc: evil@example.com');
  assert.equal(escapeHtml('<script>"alert(\'x\')&"</script>'), '&lt;script&gt;&quot;alert(&#39;x&#39;)&amp;&quot;&lt;/script&gt;');
  assert.equal(isValidEmail('test@domain.com'), true);
  assert.equal(isValidEmail('bad<script>@domain.com'), false);
});

test('isSafeExternalUrl blocks javascript and data schemes', () => {
  assert.equal(isSafeExternalUrl('https://samley-guard-os.vercel.app'), true);
  assert.equal(isSafeExternalUrl('http://example.com'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('data:text/html,hi'), false);
});

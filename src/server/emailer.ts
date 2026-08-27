import nodemailer from 'nodemailer';

export const NOTIFY_EMAILS = [
  'heyaryanbirla@gmail.com',
  'aryan@equinexx.in',
  'sandeep@webninjaz.com',
];

/** Escape HTML special chars to prevent XSS in email bodies. */
function esc(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface SendEmailParams {
  fullName: string;
  email: string;
  context: string;
}

type DeliveryMode = 'smtp' | 'ethereal';

function canUseEtherealFallback() {
  if (process.env.ALLOW_ETHEREAL_FALLBACK === 'true') return true;
  if (process.env.ALLOW_ETHEREAL_FALLBACK === 'false') return false;
  return process.env.NODE_ENV !== 'production';
}

export async function sendContactEmail({ fullName, email, context }: SendEmailParams) {
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPortRaw = process.env.SMTP_PORT?.trim();
  const smtpPort = smtpPortRaw ? Number(smtpPortRaw) : 587;
  const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
  const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  const smtpConfigured = Boolean(smtpUser && smtpPass);

  if (!Number.isFinite(smtpPort) || smtpPort <= 0) {
    throw new Error('Invalid SMTP_PORT in environment. Please set a valid numeric SMTP_PORT.');
  }

  let transporter;
  let deliveryMode: DeliveryMode = 'smtp';

  if (smtpConfigured) {
    if (smtpHost.includes('gmail')) {
      transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
    } else {
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
    }
  } else {
    if (!canUseEtherealFallback()) {
      throw new Error(
        'SMTP credentials are missing. Set SMTP_USER and SMTP_PASS to enable real email delivery.'
      );
    }

    console.log('[Nodemailer] No SMTP_USER/SMTP_PASS in environment. Generating Ethereal test transport...');
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    deliveryMode = 'ethereal';
  }

  const senderEmail = smtpUser || 'no-reply@equinexx.in';

  // 1. Team Notification HTML Template
  const notificationHtml = `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; color: #111; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #F9F0E1;">
  <div style="background-color: #1A1919; color: #F7F0E3; border: 1px solid #74251F; padding: 24px; border-radius: 4px;">
    <h2 style="color: #F7F0E3; border-bottom: 2px solid #74251F; padding-bottom: 10px; margin-top: 0; font-size: 20px;">
      New Contact Form Submission — Equinexx
    </h2>
    <table style="width: 100%; border-collapse: collapse; margin-top: 16px; color: #F7F0E3;">
      <tr><td style="padding: 8px 0; font-weight: 600; width: 110px; color: #ffd89a;">Name</td><td>${esc(fullName)}</td></tr>
      <tr><td style="padding: 8px 0; font-weight: 600; color: #ffd89a;">Email</td><td><a href="mailto:${esc(email)}" style="color: #ffd89a;">${esc(email)}</a></td></tr>
    </table>
    <h3 style="margin-top: 24px; color: #F7F0E3; font-size: 16px;">Message</h3>
    <p style="background: #242323; padding: 16px; line-height: 1.6; border-left: 3px solid #74251F; color: #F7F0E3; margin: 0;">${esc(context).replace(/\n/g, '<br>')}</p>
    
  </div>
</body>
</html>`;

  // 2. User Confirmation HTML Template
  const confirmationHtml = `
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; color: #111; max-width: 600px; margin: 0 auto; padding: 24px; background-color: #F9F0E1;">
  <div style="background-color: #1A1919; color: #F7F0E3; border: 1px solid #74251F; padding: 24px; border-radius: 4px;">
    <h2 style="color: #F7F0E3; border-bottom: 2px solid #74251F; padding-bottom: 10px; margin-top: 0; font-size: 20px;">
      Thank you, ${esc(fullName)}!
    </h2>
    <p style="line-height: 1.7; margin-top: 16px; color: #F7F0E3;">
      We've received your message and our team will review it shortly.
      We'll be in touch where there is relevance and alignment.
    </p>
    <hr style="border: none; border-top: 1px solid #333; margin: 24px 0;"/>
    <h3 style="color: #F7F0E3; font-size: 16px;">Your submission</h3>
    <table style="width: 100%; border-collapse: collapse; color: #F7F0E3;">
      <tr><td style="padding: 6px 0; font-weight: 600; vertical-align: top; color: #ffd89a;">Message</td><td style="line-height: 1.6;">${esc(context).replace(/\n/g, '<br>')}</td></tr>
    </table>
    <p style="margin-top: 32px; color: #aaa; font-weight: 500;">— The Equinexx Team</p>
  </div>
</body>
</html>`;

  // Send both emails in parallel using Promise.all
  const [teamResult, userResult] = await Promise.all([
    transporter.sendMail({
      from: `"Equinexx Contact" <${senderEmail}>`,
      to: NOTIFY_EMAILS.join(', '),
      replyTo: email,
      subject: `New Enquiry: ${esc(fullName)} — Equinexx`,
      html: notificationHtml,
    }),
    transporter.sendMail({
      from: `"Equinexx" <${senderEmail}>`,
      to: email,
      subject: "We've received your message — Equinexx",
      html: confirmationHtml,
    }),
  ]);

  console.log('[Nodemailer] Emails sent successfully. Team MsgID:', teamResult.messageId);

  const testUrl = nodemailer.getTestMessageUrl(teamResult);
  if (testUrl) {
    console.log('[Nodemailer] Test Preview URL:', testUrl);
  }

  return { teamResult, userResult, testUrl, deliveryMode };
}

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { sendContactEmail } from '../src/server/emailer';

function validateApiBody(body: any) {
  const errors: Record<string, string> = {};
  if (!body.fullName?.trim()) errors.fullName = 'Full name is required';
  if (!body.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    errors.email = 'Enter a valid email address';
  }
  if (!body.context?.trim()) errors.context = 'Message is required';
  return errors;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const errors = validateApiBody(body);

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ success: false, errors });
    }

    const result = await sendContactEmail({
      fullName: body.fullName,
      email: body.email,
      context: body.context,
    });

    return res.status(200).json({
      success: true,
      message: 'Email sent successfully',
      deliveryMode: result.deliveryMode,
      testUrl: result.testUrl || null,
    });
  } catch (err: any) {
    console.error('[Vercel API /api/contact Error]:', err);
    return res.status(500).json({
      success: false,
      error: err?.message || 'Failed to send email.',
    });
  }
}

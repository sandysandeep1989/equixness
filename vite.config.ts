import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import dotenv from 'dotenv';
import { sendContactEmail } from './src/server/emailer';

dotenv.config();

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

function attachContactMiddleware(middlewares: any) {
  middlewares.use('/api/contact', async (req: any, res: any) => {
    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk: any) => {
        body += chunk;
      });
      req.on('end', async () => {
        try {
          const data = JSON.parse(body || '{}');
          const errors = validateApiBody(data);

          if (Object.keys(errors).length > 0) {
            res.statusCode = 422;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, errors }));
            return;
          }

          const { fullName, email, context } = data;
          const result = await sendContactEmail({ fullName, email, context });

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              success: true,
              message: 'Email sent successfully',
              deliveryMode: result.deliveryMode,
              testUrl: result.testUrl || null,
            })
          );
        } catch (err: any) {
          console.error('[API /api/contact Error]:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              success: false,
              error: err?.message || 'Failed to send email. Please try again later.',
            })
          );
        }
      });
    } else {
      res.statusCode = 405;
      res.end('Method Not Allowed');
    }
  });
}

function contactApiPlugin(): Plugin {
  return {
    name: 'contact-api-plugin',
    configureServer(server) {
      attachContactMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), contactApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: '0.0.0.0',
      port: 3001,
      allowedHosts: ['equinexx.in', 'www.equinexx.in'],
    },
  };
});
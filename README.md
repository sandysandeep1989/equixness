<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/90aaf4a9-e790-4d67-a82a-c714a73cd0af

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Configure SMTP variables in `.env` for real contact-form email delivery:
   - `SMTP_HOST` (example: `smtp.gmail.com`)
   - `SMTP_PORT` (example: `587`)
   - `SMTP_USER`
   - `SMTP_PASS` (for Gmail, use an App Password)
   - Optional: `ALLOW_ETHEREAL_FALLBACK=true` to allow test-mode delivery when SMTP creds are missing
4. Run the app:
   `npm run dev`

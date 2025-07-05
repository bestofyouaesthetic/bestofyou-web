# Netlify Functions

This directory contains serverless functions for the Best of You Aesthetic website.

## Available Functions

### `send-confirmation-email`

Sends a confirmation email to users who submit the VIP subscription form.

#### Environment Variables

You'll need to set the following environment variables in your Netlify site settings:

- `SMTP_HOST` - Your SMTP server hostname
- `SMTP_PORT` - SMTP port (usually 587 for TLS or 465 for SSL)
- `SMTP_SECURE` - 'true' for SSL, 'false' for TLS
- `SMTP_USER` - SMTP username
- `SMTP_PASSWORD` - SMTP password
- `EMAIL_FROM` - Sender email address (e.g., "Best of You Aesthetic <noreply@bestofyou-aesthetic.de>")
- `REPLY_TO_EMAIL` - Reply-to email address (e.g., "info@bestofyou-aesthetic.de")
- `ADMIN_EMAIL` - (Optional) Email address to receive a copy of each submission

#### Local Development

1. Create a `.env` file in the project root with the environment variables above
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Start the Netlify dev server:
   ```bash
   netlify dev
   ```

The function will be available at `http://localhost:8888/.netlify/functions/send-confirmation-email`

## Deployment

These functions are automatically deployed when you push to your Git repository. Make sure all environment variables are set in your Netlify site settings.

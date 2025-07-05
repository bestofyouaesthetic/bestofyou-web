import { Handler } from '@netlify/functions';
import { Resend } from 'resend';

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export const handler: Handler = async event => {
  console.log('Received request:', {
    method: event.httpMethod,
    headers: event.headers,
    body: event.body,
  });

  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method Not Allowed' }),
    };
  }

  try {
    // Parse the form data
    const formData = JSON.parse(event.body || '{}');
    const { name, email, comment = '' } = formData;

    if (!email) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Email is required' }),
      };
    }

    console.log('Sending email with data:', { name, email, comment });

    // Send email using Resend with enhanced deliverability settings
    const response = await resend.emails.send({
      from: `Best of You <${process.env.FROM_EMAIL}>`,
      to: email,
      subject: 'Vielen Dank für Ihre Anmeldung!',
      // Add headers to improve deliverability
      headers: {
        'X-Entity-Ref-ID': new Date().getTime().toString(),
        'List-Unsubscribe': `https://bestofyou-aesthetic.de/unsubscribe?email=${encodeURIComponent(email)}`,
      },
      // Add reply-to header
      replyTo: process.env.REPLY_TO_EMAIL || process.env.FROM_EMAIL,
      // Add message stream (if using Resend's streams)
      // message_stream: 'broadcast',
      
      // HTML version
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Vielen Dank für Ihre Anmeldung, ${name || 'lieber Kunde'}!</h1>
          <p>Wir haben Ihre Anmeldung zur VIP-Liste erhalten und freuen uns, Sie auf dem Laufenden zu halten.</p>
          ${comment ? `<p><strong>Ihre Nachricht an uns:</strong><br>${comment}</p>` : ''}
          <p>Mit freundlichen Grüßen,<br>Ihr Best of You Team</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #777;">
            Sie erhalten diese E-Mail, weil Sie sich für unseren Newsletter angemeldet haben. 
            <a href="https://bestofyou-aesthetic.de/unsubscribe?email=${encodeURIComponent(email)}" style="color: #666;">Abmelden</a>.
          </p>
        </div>
      `,
      
      // Plain text version (already good, just adding unsubscribe)
      text: `
        Vielen Dank für Ihre Anmeldung, ${name || 'lieber Kunde'}!
        
        Wir haben Ihre Anmeldung zur VIP-Liste erhalten und freuen uns, Sie auf dem Laufenden zu halten.
        
        ${comment ? `Ihre Nachricht an uns:\n${comment}\n\n` : ''}
        Mit freundlichen Grüßen,
        Ihr Best of You Team
        
        ---
        Sie erhalten diese E-Mail, weil Sie sich für unseren Newsletter angemeldet haben.
        Zum Abmelden besuchen Sie: https://bestofyou-aesthetic.de/unsubscribe?email=${encodeURIComponent(email)}
      `,
    });

    // Check if the response indicates an error
    if (!response || (response as any).error) {
      throw new Error((response as any)?.error?.message || 'Failed to send email');
    }

    console.log('Email sent successfully:', JSON.stringify(response, null, 2));

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Email sent successfully' }),
    };
  } catch (error) {
    console.error('Error sending email:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to send email';

    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: 'Error sending email',
        error: errorMessage,
        // In development, include more details
        ...(process.env.NODE_ENV === 'development' && {
          details: error instanceof Error ? error.stack : JSON.stringify(error),
        }),
      }),
    };
  }
};

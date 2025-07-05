import { Handler } from '@netlify/functions';
import { Resend } from 'resend';

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export const handler: Handler = async event => {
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

    // Send email using Resend
    await resend.emails.send({
      from: `Best of You <${process.env.FROM_EMAIL}>`,
      to: email,
      subject: 'Vielen Dank für Ihre Anmeldung!',
      html: `
        <h1>Vielen Dank für Ihre Anmeldung, ${name || 'lieber Gast'}!</h1>
        <p>Wir haben Ihre Anmeldung erhalten und freuen uns, Sie bald bei uns begrüßen zu dürfen.</p>
        ${comment ? `<p><strong>Ihre Nachricht an uns:</strong><br>${comment}</p>` : ''}
        <p>Bleiben Sie gespannt auf weitere Neuigkeiten!</p>
        <p>Ihr Best of You Team</p>
      `,
      text: `
        Vielen Dank für Ihre Anmeldung, ${name || 'lieber Gast'}!
        
        Wir haben Ihre Anmeldung erhalten und freuen uns, Sie bald bei uns begrüßen zu dürfen.
        
        ${comment ? `Ihre Nachricht an uns: ${comment}\n` : ''}
        Bleiben Sie gespannt auf weitere Neuigkeiten!
        
        Ihr Best of You Team
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Email sent successfully' }),
    };
  } catch (error) {
    console.error('Error sending email:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error sending email', error: errorMessage }),
    };
  }
};

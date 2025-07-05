import { Handler } from '@netlify/functions';
import nodemailer from 'nodemailer';
import { getConfirmationEmailHtml, getConfirmationEmailText } from './email-templates';

// Type for the form data we expect to receive
interface FormData {
  name: string;
  email: string;
  message?: string;
  lang?: string;
  'form-name': string;
  'bot-field'?: string; // Honeypot field
}

// Create a transporter object using SMTP transport
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });
};

export const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method Not Allowed' }),
    };
  }

  try {
    // Parse the form data
    const formData = JSON.parse(event.body || '{}') as FormData;
    
    // Check for bot submissions via honeypot field
    if (formData['bot-field']) {
      console.log('Bot detected via honeypot field');
      return {
        statusCode: 200,
        body: JSON.stringify({ message: 'Thank you for your submission!' }),
      };
    }

    // Validate required fields
    if (!formData.name || !formData.email) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Name and email are required' }),
      };
    }

    // Default to German if no language is provided
    const lang = formData.lang || 'de';
    
    // Create email content
    const emailHtml = getConfirmationEmailHtml(formData.name, lang);
    const emailText = getConfirmationEmailText(formData.name, lang);

    // Create a test account if in development
    let transporter = createTransporter();

    // Send email
    await transporter.sendMail({
      from: `"Best of You Aesthetic" <${process.env.EMAIL_FROM || 'noreply@bestofyou-aesthetic.de'}>`,
      to: formData.email,
      subject: lang === 'de' 
        ? 'Vielen Dank für Ihre Anmeldung' 
        : lang === 'en' 
          ? 'Thank you for your registration' 
          : 'شكرا لتسجيلك',
      text: emailText,
      html: emailHtml,
      replyTo: process.env.REPLY_TO_EMAIL || 'info@bestofyou-aesthetic.de',
    });

    // Optional: Send a copy to the admin
    if (process.env.ADMIN_EMAIL) {
      await transporter.sendMail({
        from: `"Best of You Aesthetic" <${process.env.EMAIL_FROM || 'noreply@bestofyou-aesthetic.de'}>`,
        to: process.env.ADMIN_EMAIL,
        subject: `New VIP Subscription: ${formData.name}`,
        text: `New subscription from: ${formData.name} <${formData.email}>\n\nMessage: ${formData.message || 'No message provided'}\n\nLanguage: ${lang}`,
      });
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Confirmation email sent successfully' }),
    };
  } catch (error) {
    console.error('Error sending email:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        message: 'Error sending confirmation email',
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
    };
  }
};

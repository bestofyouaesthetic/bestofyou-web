import { NextRequest, NextResponse } from 'next/server';
import Mailjet from 'node-mailjet';

function getMailjetClient() {
  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error('Mailjet API credentials are not configured');
  }
  return Mailjet.apiConnect(
    process.env.MAILJET_API_KEY,
    process.env.MAILJET_SECRET_KEY
  );
}

export async function POST(request: NextRequest) {
  try {
    // Parse the form data
    const formData = await request.json();
    const {
      formType = 'vip',
      name,
      email,
      comment = '',
      phone = '',
      message = '',
      lang = 'de',
      sourcePath = '',
      sourceButton = '',
      referrer = '',
    } = formData;

    // Ensure we have required data
    if (!email || !name) {
      return NextResponse.json({ message: 'Email and name are required' }, { status: 400 });
    }

    // Get the GbR notification email from environment variables
    const notificationEmail = process.env.GBR_NOTIFICATION_EMAIL || 'info@bestofyou-aesthetic.de';

    // Create different email content based on form type
    const isContactForm = formType === 'contact';
    const notificationSubject = isContactForm
      ? `New Contact Form Message - ${name}`
      : `New VIP Subscription - ${name}`;

    const notificationHtml = isContactForm
      ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Contact Form Message</h2>
        
        <div style="background: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3 style="color: #555; margin-top: 0;">Contact Details:</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
          <p><strong>Language:</strong> ${lang.toUpperCase()}</p>
          ${sourcePath ? `<p><strong>Source Page:</strong> ${sourcePath}</p>` : ''}
          ${sourceButton ? `<p><strong>Source Button:</strong> ${sourceButton}</p>` : ''}
          ${referrer ? `<p><strong>Referrer:</strong> ${referrer}</p>` : ''}
          <p><strong>Submission Time:</strong> ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}</p>
        </div>
        
        ${
          message
            ? `
          <div style="background: #fff; border-left: 4px solid #C7B78B; padding: 15px; margin: 20px 0;">
            <h3 style="color: #555; margin-top: 0;">Message:</h3>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
        `
            : ''
        }
        
        <p style="font-size: 12px; color: #777;">
          This is an automated notification from the Best of You website contact form.
        </p>
      </div>
    `
      : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New VIP Subscription Received</h2>
        
        <div style="background: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
          <h3 style="color: #555; margin-top: 0;">Customer Details:</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Language:</strong> ${lang.toUpperCase()}</p>
          ${sourcePath ? `<p><strong>Source Page:</strong> ${sourcePath}</p>` : ''}
          ${comment ? `<p><strong>Comment:</strong> ${comment}</p>` : ''}
          <p><strong>Submission Time:</strong> ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}</p>
        </div>
        
        <p>This customer has been automatically added to the VIP list and will receive the welcome email.</p>
        
        <p style="font-size: 12px; color: #777;">
          This is an automated notification from the Best of You website.
        </p>
      </div>
    `;

    const notificationText = isContactForm
      ? `
      NEW CONTACT FORM MESSAGE
      ========================

      Contact Details:
      ----------------
      Name: ${name}
      Email: ${email}
      ${phone ? `Phone: ${phone}` : ''}
      Language: ${lang.toUpperCase()}
      ${sourcePath ? `Source Page: ${sourcePath}` : ''}
      ${sourceButton ? `Source Button: ${sourceButton}` : ''}
      ${referrer ? `Referrer: ${referrer}` : ''}
      Submission Time: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}

      ${message ? `Message:\n${message}\n` : ''}

      ---
      This is an automated notification from the Best of You website contact form.
    `
      : `
      NEW VIP SUBSCRIPTION RECEIVED
      =============================

      Customer Details:
      ----------------
      Name: ${name}
      Email: ${email}
      Language: ${lang.toUpperCase()}
      ${sourcePath ? `Source Page: ${sourcePath}` : ''}
      ${comment ? `Comment: ${comment}` : ''}
      Submission Time: ${new Date().toLocaleString('de-DE', { timeZone: 'Europe/Berlin' })}

      This customer has been automatically added to the VIP list and will receive the welcome email.

      ---
      This is an automated notification from the Best of You website.
    `;

    console.log('Sending notification email:', { formType, name, email, lang, sourcePath });

    // Send notification email to GbR team
    const mailjet = getMailjetClient();
    const fromEmail = process.env.FROM_EMAIL || 'info@bestofyou-aesthetic.de';
    
    const result = await mailjet
      .post('send', { version: 'v3.1' })
      .request({
        Messages: [
          {
            From: {
              Email: fromEmail,
              Name: 'Best of You Website',
            },
            To: [
              {
                Email: notificationEmail,
                Name: 'Best of You Team',
              },
            ],
            Subject: notificationSubject,
            TextPart: notificationText,
            HTMLPart: notificationHtml,
            CustomID: `notification-${formType}-${Date.now()}`,
          },
        ],
      });

    console.log('Notification email sent successfully via Mailjet:', result.body);

    return NextResponse.json({ message: 'Notification sent successfully' });
  } catch (error) {
    console.error('Error sending notification email:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to send notification email';

    return NextResponse.json(
      {
        success: false,
        message: 'Error sending notification email',
        error: errorMessage,
        ...(process.env.NODE_ENV === 'development' && {
          details: error instanceof Error ? error.stack : JSON.stringify(error),
        }),
      },
      { status: 500 }
    );
  }
}


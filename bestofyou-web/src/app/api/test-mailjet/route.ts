import { NextResponse } from 'next/server';
import Mailjet from 'node-mailjet';

function getMailjetClient() {
  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error('Mailjet API credentials are not configured');
  }
  return Mailjet.apiConnect(process.env.MAILJET_API_KEY, process.env.MAILJET_SECRET_KEY);
}

export async function GET() {
  try {
    console.log('Testing Mailjet connection...');
    console.log('API Key exists:', !!process.env.MAILJET_API_KEY);
    console.log('Secret Key exists:', !!process.env.MAILJET_SECRET_KEY);
    console.log('From Email:', process.env.FROM_EMAIL);

    const mailjet = getMailjetClient();
    const fromEmail = process.env.FROM_EMAIL || 'info@bestofyou-aesthetic.de';

    // Test with a simple email
    const result = await mailjet.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: {
            Email: fromEmail,
            Name: 'Best of You Test',
          },
          To: [
            {
              Email: fromEmail, // Send to yourself for testing
              Name: 'Test Recipient',
            },
          ],
          Subject: 'Mailjet Test Email',
          TextPart: 'This is a test email to verify Mailjet connectivity.',
          HTMLPart: '<p>This is a test email to verify Mailjet connectivity.</p>',
          CustomID: `test-${Date.now()}`,
        },
      ],
    });

    console.log('Test email sent successfully:', result.body);

    return NextResponse.json({
      success: true,
      message: 'Test email sent successfully',
      result: result.body,
    });
  } catch (error) {
    console.error('Mailjet test error:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        details: error,
      },
      { status: 500 }
    );
  }
}

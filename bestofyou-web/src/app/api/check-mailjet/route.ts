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
    console.log('Checking Mailjet account status...');

    const mailjet = getMailjetClient();

    // Check account info
    const accountInfo = await mailjet.get('account').request();
    console.log('Account info:', accountInfo.body);

    // Check sender domains
    const senderDomains = await mailjet.get('sender').request();
    console.log('Sender domains:', senderDomains.body);

    return NextResponse.json({
      success: true,
      accountInfo: accountInfo.body,
      senderDomains: senderDomains.body,
    });
  } catch (error) {
    console.error('Mailjet account check error:', error);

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

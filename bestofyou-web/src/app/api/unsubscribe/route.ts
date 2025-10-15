import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Parse the form data
    const formData = await request.formData();
    const email = formData.get('email')?.toString();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // For now, just log the unsubscribe request
    // In a full implementation, you would:
    // 1. Update the user's subscription status in the database
    // 2. Send a confirmation email
    // 3. Log the unsubscribe action for compliance

    console.log('Unsubscribe request:', {
      email,
      timestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || 'unknown',
      userAgent: request.headers.get('user-agent') || 'unknown',
    });

    // Return success response
    return NextResponse.json({
      message: 'Successfully unsubscribed',
      success: true,
    });
  } catch (error) {
    console.error('Unsubscribe error:', error);
    return NextResponse.json(
      {
        error: 'Failed to process unsubscribe request',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

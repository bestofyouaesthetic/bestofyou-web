import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import Mailjet from 'node-mailjet';

// Initialize Supabase client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Initialize Mailjet client
function getMailjetClient() {
  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error('Mailjet API credentials are not configured');
  }
  return Mailjet.apiConnect(process.env.MAILJET_API_KEY, process.env.MAILJET_SECRET_KEY);
}

export async function POST(request: NextRequest) {
  try {
    // Parse the form data
    const formData = await request.formData();
    const { name, email, phone, message, consent, sourcePath, sourceButton, referrer, timestamp } =
      Object.fromEntries(formData.entries());

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    // Validate consent
    if (consent !== 'yes') {
      return NextResponse.json({ error: 'Consent is required' }, { status: 400 });
    }

    // Get client IP and user agent
    const ipAddress =
      request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // Determine language from sourcePath or default to German
    const sourcePathStr = sourcePath?.toString() || '';
    const lang = sourcePathStr.startsWith('/en/')
      ? 'en'
      : sourcePathStr.startsWith('/ar/')
        ? 'ar'
        : 'de';

    // Store in database
    const { data: contactForm, error: dbError } = await supabase
      .from('contact_forms')
      .insert({
        name: name.toString(),
        email: email.toString(),
        phone: phone?.toString() || null,
        message: message.toString(),
        lang,
        source_path: sourcePath?.toString() || null,
        source_button: sourceButton?.toString() || null,
        referrer: referrer?.toString() || null,
        consent: true,
        ip_address: ipAddress,
        user_agent: userAgent,
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      // Don't fail the form submission if database fails
    }

    // Send confirmation email to customer
    try {
      console.log('Attempting to send confirmation email...');
      console.log('Mailjet API Key exists:', !!process.env.MAILJET_API_KEY);
      console.log('Mailjet Secret Key exists:', !!process.env.MAILJET_SECRET_KEY);
      console.log('From Email:', process.env.FROM_EMAIL);

      const mailjet = getMailjetClient();
      const fromEmail = process.env.FROM_EMAIL || 'info@bestofyou-aesthetic.de';

      // Email templates for different languages
      const emailTemplates = {
        de: {
          subject: 'Vielen Dank für Ihre Nachricht - Best of You Aesthetics',
          html: (name: string) => `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h1 style="color: #333;">Hallo ${name}!</h1>
              <p>Vielen Dank für Ihre Nachricht. Wir haben Ihre Anfrage erhalten und werden uns schnellstmöglich bei Ihnen melden.</p>
              
              <div style="background: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #555; margin-top: 0;">Ihre Nachricht:</h3>
                <p style="white-space: pre-wrap;">${message}</p>
              </div>
              
              <p>Wir freuen uns darauf, von Ihnen zu hören und Ihre Fragen zu beantworten.</p>
              
              <p>Mit freundlichen Grüßen,<br>Ihr Best of You Team</p>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
              <p style="font-size: 12px; color: #777;">
                Best of You Aesthetics<br>
                Am Michaelshof 4A, 3. OG<br>
                53177 Bonn<br>
                E-Mail: info@bestofyou-aesthetic.de
              </p>
            </div>
          `,
          text: (name: string) => `
            Hallo ${name}!
            
            Vielen Dank für Ihre Nachricht. Wir haben Ihre Anfrage erhalten und werden uns schnellstmöglich bei Ihnen melden.
            
            Ihre Nachricht:
            ${message}
            
            Wir freuen uns darauf, von Ihnen zu hören und Ihre Fragen zu beantworten.
            
            Mit freundlichen Grüßen,
            Ihr Best of You Team
            
            ---
            Best of You Aesthetics
            Am Michaelshof 4A, 3. OG
            53177 Bonn
            E-Mail: info@bestofyou-aesthetic.de
          `,
        },
        en: {
          subject: 'Thank you for your message - Best of You Aesthetics',
          html: (name: string) => `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h1 style="color: #333;">Hello ${name}!</h1>
              <p>Thank you for your message. We have received your inquiry and will get back to you as soon as possible.</p>
              
              <div style="background: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #555; margin-top: 0;">Your message:</h3>
                <p style="white-space: pre-wrap;">${message}</p>
              </div>
              
              <p>We look forward to hearing from you and answering your questions.</p>
              
              <p>Best regards,<br>Your Best of You Team</p>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
              <p style="font-size: 12px; color: #777;">
                Best of You Aesthetics<br>
                Am Michaelshof 4A, 3. OG<br>
                53177 Bonn<br>
                E-Mail: info@bestofyou-aesthetic.de
              </p>
            </div>
          `,
          text: (name: string) => `
            Hello ${name}!
            
            Thank you for your message. We have received your inquiry and will get back to you as soon as possible.
            
            Your message:
            ${message}
            
            We look forward to hearing from you and answering your questions.
            
            Best regards,
            Your Best of You Team
            
            ---
            Best of You Aesthetics
            Am Michaelshof 4A, 3. OG
            53177 Bonn
            E-Mail: info@bestofyou-aesthetic.de
          `,
        },
        ar: {
          subject: 'شكراً لرسالتك - Best of You Aesthetics',
          html: (name: string) => `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: rtl; text-align: right;">
              <h1 style="color: #333;">مرحباً ${name}!</h1>
              <p>شكراً لرسالتك. لقد تلقينا استفسارك وسنرد عليك في أقرب وقت ممكن.</p>
              
              <div style="background: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
                <h3 style="color: #555; margin-top: 0;">رسالتك:</h3>
                <p style="white-space: pre-wrap;">${message}</p>
              </div>
              
              <p>نحن نتطلع إلى الاستماع منك والإجابة على أسئلتك.</p>
              
              <p>مع أطيب التحيات،<br>فريق Best of You</p>
              
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
              <p style="font-size: 12px; color: #777;">
                Best of You Aesthetics<br>
                Am Michaelshof 4A, 3. OG<br>
                53177 Bonn<br>
                E-Mail: info@bestofyou-aesthetic.de
              </p>
            </div>
          `,
          text: (name: string) => `
            مرحباً ${name}!
            
            شكراً لرسالتك. لقد تلقينا استفسارك وسنرد عليك في أقرب وقت ممكن.
            
            رسالتك:
            ${message}
            
            نحن نتطلع إلى الاستماع منك والإجابة على أسئلتك.
            
            مع أطيب التحيات،
            فريق Best of You
            
            ---
            Best of You Aesthetics
            Am Michaelshof 4A, 3. OG
            53177 Bonn
            E-Mail: info@bestofyou-aesthetic.de
          `,
        },
      };

      const template = emailTemplates[lang as keyof typeof emailTemplates] || emailTemplates.de;

      await mailjet.post('send', { version: 'v3.1' }).request({
        Messages: [
          {
            From: {
              Email: fromEmail,
              Name: 'Best of You Aesthetics',
            },
            To: [
              {
                Email: email.toString(),
                Name: name.toString(),
              },
            ],
            Subject: template.subject,
            TextPart: template.text(name.toString()),
            HTMLPart: template.html(name.toString()),
            CustomID: `contact-confirmation-${Date.now()}`,
          },
        ],
      });

      console.log('Confirmation email sent to customer:', email);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      console.error('Email error details:', {
        message: emailError instanceof Error ? emailError.message : 'Unknown error',
        stack: emailError instanceof Error ? emailError.stack : undefined,
        emailError,
      });
      // Don't fail the form submission if email fails
    }

    // Log the submission
    console.log('Contact form submitted:', {
      id: contactForm?.id,
      name,
      email,
      phone,
      message: message.toString().substring(0, 100) + '...',
      lang,
      sourcePath,
      sourceButton,
      referrer,
      timestamp,
    });

    // Return success response
    return NextResponse.json({
      message: 'Contact form submitted successfully',
      success: true,
      id: contactForm?.id,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        error: 'Failed to submit contact form',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from 'next/server';
import Mailjet from 'node-mailjet';

const EUROPEAN_COUNTRIES = [
  'AL',
  'AD',
  'AM',
  'AT',
  'AZ',
  'BY',
  'BE',
  'BA',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'GE',
  'DE',
  'GR',
  'HU',
  'IS',
  'IE',
  'IT',
  'KZ',
  'XK',
  'LV',
  'LI',
  'LT',
  'LU',
  'MT',
  'MD',
  'MC',
  'ME',
  'NL',
  'MK',
  'NO',
  'PL',
  'PT',
  'RO',
  'RS',
  'RU',
  'SM',
  'SK',
  'SI',
  'ES',
  'SE',
  'CH',
  'TR',
  'UA',
  'GB',
  'VA',
];

function getMailjetClient() {
  if (!process.env.MAILJET_API_KEY || !process.env.MAILJET_SECRET_KEY) {
    throw new Error('Mailjet API credentials are not configured');
  }
  return Mailjet.apiConnect(process.env.MAILJET_API_KEY, process.env.MAILJET_SECRET_KEY);
}

export async function POST(request: NextRequest) {
  try {
    // Get country from headers
    const country = request.headers.get('x-country') || '';

    // Validate country is in Europe
    if (country && !EUROPEAN_COUNTRIES.includes(country)) {
      return NextResponse.json(
        {
          error: 'VIP registration is currently only available for European residents.',
          country: country || 'Unknown',
        },
        { status: 403 }
      );
    }

    // Parse the form data
    const formData = await request.json();
    const { name, email, comment = '', lang = 'de' } = formData;

    // Ensure we have a valid email before proceeding
    if (!email) {
      return NextResponse.json({ message: 'Email is required' }, { status: 400 });
    }

    // Get base URL
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bestofyou-aesthetic.de';
    const unsubscribeUrl = new URL(`/${lang}/unsubscribe`, baseUrl);
    unsubscribeUrl.searchParams.set('email', email);

    // Email content templates
    const emailTemplates = {
      de: {
        subject: 'Willkommen in unserer Early-Bird VIP-Liste!',
        html: (name: string) => `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #333;">Herzlich willkommen, ${name || 'lieber Gast'}!</h1>
            <p>Vielen Dank, dass Sie sich für unsere Early-Bird VIP-Liste angemeldet haben!</p>
            
            <h3 style="color: #555; margin-top: 25px;">Ihr exklusiver Vorteil:</h3>
            <p style="background: #f8f8f8; padding: 15px; border-radius: 5px;">
              <strong>20% Rabatt</strong> auf Ihre erste Behandlung bei uns!<br>
              Gültig für alle Behandlungen ab Herbst 2025.
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">So geht's:</h3>
            <ol>
              <li>Buchen Sie Ihre Wunschbehandlung ab Herbst 2025</li>
              <li>Zeigen Sie diese E-Mail bei Ihrem Termin vor</li>
              <li>Erhalten Sie automatisch 20% Rabatt auf Ihre Behandlung</li>
            </ol>
            
            <p>Wir freuen uns darauf, Sie bald bei uns begrüßen zu dürfen!</p>
            
            <p>Mit freundlichen Grüßen,<br>Ihr Best of You Team</p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #777;">
              Sie erhalten diese E-Mail, weil Sie sich für unsere Early-Bird VIP-Liste angemeldet haben. 
              <a href="${unsubscribeUrl.toString()}" style="color: #666;">Von der Liste abmelden</a>.
            </p>
          </div>
        `,
        text: (name: string) => `
          HERZLICH WILLKOMMEN IN UNSERER EARLY-BIRD VIP-LISTE!
          ===========================================

          Hallo ${name || 'lieber Gast'},

          Vielen Dank, dass Sie sich für unsere Early-Bird VIP-Liste angemeldet haben!

          IHR EXKLUSIVER VORTEIL:
          ---------------------
          20% Rabatt auf Ihre erste Behandlung bei uns!
          Gültig für alle Behandlungen ab Herbst 2025.

          SO GEHT'S:
          ---------
          1. Buchen Sie Ihre Wunschbehandlung ab Herbst 2025
          2. Zeigen Sie diese E-Mail bei Ihrem Termin vor
          3. Erhalten Sie automatisch 20% Rabatt auf Ihre Behandlung

          Wir freuen uns darauf, Sie bald bei uns begrüßen zu dürfen!

          Mit freundlichen Grüßen,
          Ihr Best of You Team

          ---
          Sie erhalten diese E-Mail, weil Sie sich für unsere Early-Bird-VIP-Liste angemeldet haben.
          Um sich von der Liste abzumelden, besuchen Sie: ${unsubscribeUrl.toString()}
        `,
      },
      en: {
        subject: 'Welcome to our Early-Bird VIP List!',
        html: (name: string) => `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #333;">Welcome, ${name || 'dear guest'}!</h1>
            <p>Thank you for joining our Early-Bird VIP list!</p>
            
            <h3 style="color: #555; margin-top: 25px;">Your exclusive benefit:</h3>
            <p style="background: #f8f8f8; padding: 15px; border-radius: 5px;">
              <strong>20% discount</strong> on your first treatment with us!<br>
              Valid for all treatments starting Fall 2025.
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">How it works:</h3>
            <ol>
              <li>Book your desired treatment from Fall 2025</li>
              <li>Show this email at your appointment</li>
              <li>Receive 20% off your treatment automatically</li>
            </ol>
            
            <p>We look forward to welcoming you soon!</p>
            
            <p>Best regards,<br>Your Best of You Team</p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #777;">
              You're receiving this email because you signed up for our early-bird VIP list.
              <a href="${unsubscribeUrl.toString()}" style="color: #666;">Unsubscribe</a>.
            </p>
          </div>
        `,
        text: (name: string) => `
          WELCOME TO OUR EARLY-BIRD VIP LIST!
          ===============================

          Hello ${name || 'dear guest'},

          Thank you for joining our Early-Bird VIP list!

          YOUR EXCLUSIVE BENEFIT:
          ---------------------
          20% discount on your first treatment with us!
          Valid for all treatments starting Fall 2025.

          HOW IT WORKS:
          ------------
          1. Book your desired treatment from Fall 2025
          2. Show this email at your appointment
          3. Receive 20% off your treatment automatically

          We look forward to welcoming you soon!

          Best regards,
          Your Best of You Team

          ---
          You're receiving this email because you signed up for our early-bird VIP list.
          To unsubscribe, visit: ${unsubscribeUrl.toString()}
        `,
      },
      ar: {
        subject: 'مرحباً بكم في قائمة VIP المبكرة لدينا!',
        html: (name: string) => `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; direction: rtl; text-align: right;">
            <h1 style="color: #333;">مرحباً ${name || 'عزيزي الضيف'}!</h1>
            <p>شكراً لانضمامك إلى قائمة VIP المبكرة لدينا!</p>
            
            <h3 style="color: #555; margin-top: 25px;">ميزتك الحصرية:</h3>
            <p style="background: #f8f8f8; padding: 15px; border-radius: 5px;">
              <strong>خصم 20%</strong> على جلستك الأولى معنا!<br>
              ساري المفعول لجميع العلاجات اعتبارًا من الخريف ٢٠٢٥
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">كيف تعمل:</h3>
            <ol>
              <li>احجز علاجك المفضل بدءاً من الخريف ٢٠٢٥</li>
              <li>أظهر هذه الرسالة في موعدك</li>
              <li>احصل على خصم 20% على علاجك تلقائياً</li>
            </ol>
            
            <p>نحن نتطلع إلى استقبالك قريباً!</p>
            
            <p>مع أطيب التحيات،<br>فريق Best of You</p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #777;">
              أنت تتلقى هذه الرسالة لأنك انضممت إلى قائمة VIP المبكرة لدينا.
              <a href="${unsubscribeUrl.toString()}" style="color: #666;">إلغاء الاشتراك</a>.
            </p>
          </div>
        `,
        text: (name: string) => `
          مرحباً بكم في قائمة VIP المبكرة لدينا!
          ================================

          مرحباً ${name || 'عزيزي الضيف'},

          شكراً لانضمامك إلى قائمة VIP المبكرة لدينا!

          ميزتك الحصرية:
          -------------
          خصم 20% على جلستك الأولى معنا!
          ساري المفعول لجميع العلاجات اعتبارًا من الخريف ٢٠٢٥

          كيف تعمل:
          --------
          1. احجز علاجك المفضل بدءاً من الخريف ٢٠٢٥
          2. أظهر هذه الرسالة في موعدك
          3. احصل على خصم 20% على علاجك تلقائياً

          نحن نتطلع إلى استقبالك قريباً!

          مع أطيب التحيات،
          فريق Best of You

          ---
          أنت تتلقى هذه الرسالة لأنك انضممت إلى قائمة VIP المبكرة لدينا.
          لإلغاء الاشتراك: ${unsubscribeUrl.toString()}
        `,
      },
    };

    // Get the appropriate template based on language (default to German)
    const template = emailTemplates[lang as keyof typeof emailTemplates] || emailTemplates.de;

    console.log('Sending email with data:', { name, email, comment });
    console.log('Mailjet API Key exists:', !!process.env.MAILJET_API_KEY);
    console.log('Mailjet Secret Key exists:', !!process.env.MAILJET_SECRET_KEY);
    console.log('From Email:', process.env.FROM_EMAIL);

    // Send email using Mailjet
    const mailjet = getMailjetClient();
    // Use a verified domain for testing - change back to your domain once verified
    const fromEmail = process.env.FROM_EMAIL || 'info@bestofyou-aesthetic.de';
    // For testing, you might need to use: 'noreply@mailjet.com' or your verified domain

    console.log('Attempting to send email via Mailjet...');
    const result = await mailjet.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: {
            Email: fromEmail,
            Name: 'Best of You',
          },
          To: [
            {
              Email: email,
              Name: name || 'Kunde',
            },
          ],
          Subject: template.subject,
          TextPart: template.text(name),
          HTMLPart: template.html(name),
          CustomID: `vip-${Date.now()}`,
          Headers: {
            'List-Unsubscribe': `<${baseUrl}/unsubscribe?email=${encodeURIComponent(email)}>`,
          },
        },
      ],
    });

    console.log('Email sent successfully via Mailjet:', result.body);

    return NextResponse.json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    console.error('Email error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      error,
    });
    const errorMessage = error instanceof Error ? error.message : 'Failed to send email';

    return NextResponse.json(
      {
        success: false,
        message: 'Error sending email',
        error: errorMessage,
        ...(process.env.NODE_ENV === 'development' && {
          details: error instanceof Error ? error.stack : JSON.stringify(error),
        }),
      },
      { status: 500 }
    );
  }
}

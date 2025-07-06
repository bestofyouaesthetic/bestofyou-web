import { Handler } from '@netlify/functions';
import { Resend } from 'resend';

// List of European country codes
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
    // Get country from headers (set by Netlify)
    const country = event.headers['x-country'] || event.headers['X-Country'] || '';

    // Validate country is in Europe
    if (country && !EUROPEAN_COUNTRIES.includes(country)) {
      return {
        statusCode: 403,
        body: JSON.stringify({
          error: 'VIP registration is currently only available for European residents.',
          country: country || 'Unknown',
        }),
      };
    }

    // Parse the form data
    const formData = JSON.parse(event.body || '{}');
    const { name, email, comment = '', lang = 'de' } = formData;

    // Email content in different languages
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
              Gültig für alle Behandlungen ab dem 1. September 2025.
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">So geht's:</h3>
            <ol>
              <li>Buchen Sie Ihre Wunschbehandlung ab dem 1. September 2025</li>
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
        text: (name: string, email: string) => `
          HERZLICH WILLKOMMEN IN UNSERER EARLY-BIRD VIP-LISTE!
          ===========================================

          Hallo ${name || 'lieber Gast'},

          Vielen Dank, dass Sie sich für unsere Early-Bird VIP-Liste angemeldet haben!

          IHR EXKLUSIVER VORTEIL:
          ---------------------
          20% Rabatt auf Ihre erste Behandlung bei uns!
          Gültig für alle Behandlungen ab dem 1. September 2025.

          SO GEHT'S:
          ---------
          1. Buchen Sie Ihre Wunschbehandlung ab dem 1. September 2025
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
              Valid for all treatments starting September 1, 2025.
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">How it works:</h3>
            <ol>
              <li>Book your desired treatment from September 1, 2025</li>
              <li>Show this email at your appointment</li>
              <li>Receive 20% off your treatment automatically</li>
            </ol>
            
            <p>We look forward to welcoming you soon!</p>
            
            <p>Best regards,<br>Your Best of You Team</p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #777;">
              You're receiving this email because you signed up for our early-bird VIP list.
              To unsubscribe from the list, visit: ${unsubscribeUrl.toString()}
            </p>
          </div>
        `,
        text: (name: string, email: string) => `
          WELCOME TO OUR EARLY-BIRD VIP LIST!
          ===============================

          Hello ${name || 'dear guest'},

          Thank you for joining our Early-Bird VIP list!

          YOUR EXCLUSIVE BENEFIT:
          ---------------------
          20% discount on your first treatment with us!
          Valid for all treatments starting September 1, 2025.

          HOW IT WORKS:
          ------------
          1. Book your desired treatment from September 1, 2025
          2. Show this email at your appointment
          3. Receive 20% off your treatment automatically

          We look forward to welcoming you soon!

          Best regards,
          Your Best of You Team

          ---
          You're receiving this email because you signed up for our early-bird VIP list.
          To unsubscribe from the list, visit: ${unsubscribeUrl.toString()}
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
              ساري المفعول لجميع العلاجات اعتبارًا من 1 سبتمبر 2025.
            </p>
            
            <h3 style="color: #555; margin-top: 25px;">كيف تعمل:</h3>
            <ol>
              <li>احجز علاجك المفضل بدءاً من 1 سبتمبر 2025</li>
              <li>أظهر هذه الرسالة في موعدك</li>
              <li>احصل على خصم 20% على علاجك تلقائياً</li>
            </ol>
            
            <p>نحن نتطلع إلى استقبالك قريباً!</p>
            
            <p>مع أطيب التحيات،<br>فريق Best of You</p>
            
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #777;">
              أنت تتلقى هذه الرسالة لأنك انضممت إلى قائمة VIP المبكرة لدينا.
              لإلغاء الاشتراك من القائمة، قم بزيارة: ${unsubscribeUrl.toString()}
            </p>
          </div>
        `,
        text: (name: string, email: string) => `
          مرحباً بكم في قائمة VIP المبكرة لدينا!
          ================================

          مرحباً ${name || 'عزيزي الضيف'},

          شكراً لانضمامك إلى قائمة VIP المبكرة لدينا!

          ميزتك الحصرية:
          -------------
          خصم 20% على جلستك الأولى معنا!
          ساري المفعول لجميع العلاجات اعتبارًا من 1 سبتمبر 2025.

          كيف تعمل:
          --------
          1. احجز علاجك المفضل بدءاً من 1 سبتمبر 2025
          2. أظهر هذه الرسالة في موعدك
          3. احصل على خصم 20% على علاجك تلقائياً

          نحن نتطلع إلى استقبالك قريباً!

          مع أطيب التحيات،
          فريق Best of You

          ---
          أنت تتلقى هذه الرسالة لأنك انضممت إلى قائمة VIP المبكرة لدينا.
          لإلغاء الاشتراك من القائمة، قم بزيارة: ${unsubscribeUrl.toString()}
        `,
      },
    };

    // Get the appropriate template based on language (default to German)
    const template = emailTemplates[lang as keyof typeof emailTemplates] || emailTemplates.de;

    // Get the base URL based on the environment and request headers
    const getBaseUrl = (headers: { referer?: string; Referer?: string } = {}) => {
      // If we have a referer header, use its origin
      const referer = headers.referer || headers.Referer;
      if (referer) {
        try {
          const url = new URL(referer);
          return `${url.protocol}//${url.host}`;
        } catch (e) {
          console.warn('Failed to parse referer URL, falling back to production URL');
        }
      }

      // Default to production URL if no referer or if parsing failed
      return 'https://bestofyou-aesthetic.de';
    };

    const baseUrl = getBaseUrl(event.headers);
    const unsubscribeUrl = new URL(`/${lang}/unsubscribe`, baseUrl);
    unsubscribeUrl.searchParams.set('email', email);

    // Ensure we have a valid email before proceeding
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
      subject: template.subject,
      // Add headers to improve deliverability
      headers: {
        'X-Entity-Ref-ID': new Date().getTime().toString(),
        'List-Unsubscribe': `https://bestofyou-aesthetic.de/unsubscribe?email=${encodeURIComponent(email)}`,
      },
      // Add reply-to header
      replyTo: process.env.REPLY_TO_EMAIL || process.env.FROM_EMAIL,

      // Use the appropriate template based on language
      html: template.html(name),
      text: template.text(name, email),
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

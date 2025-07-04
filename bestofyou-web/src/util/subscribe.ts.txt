import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'your-email@example.com';
const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@bestofyou.com';
const IS_PRODUCTION = process.env.CONTEXT === 'production';
const BRANCH = process.env.BRANCH || 'local';

if (!RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not set');
}

const resend = new Resend(RESEND_API_KEY);

// Only send real emails in production or if explicitly enabled for testing
const shouldSendEmails = IS_PRODUCTION || process.env.ENABLE_TEST_EMAILS === 'true';

export const handler = async (event: any) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    const { email, lang } = JSON.parse(event.body);
    const gitBranch = BRANCH;
    const isMainBranch = gitBranch === 'main' || gitBranch === 'master';

    // Validate email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid email address' }),
      };
    }

    // Only send real emails in production or if test emails are enabled
    if (shouldSendEmails) {
      // Send confirmation email to subscriber (only from main branch in production)
      if (IS_PRODUCTION ? isMainBranch : true) {
        await resend.emails.send({
          from: `Best of You <${FROM_EMAIL}>`,
          to: email,
          subject: getEmailSubject(lang, gitBranch),
          html: getSubscriberEmail(lang, gitBranch, isMainBranch),
        });
      }

      // Always notify admin about signups
      await resend.emails.send({
        from: `Best of You <${FROM_EMAIL}>`,
        to: ADMIN_EMAIL,
        subject: `[${gitBranch.toUpperCase()}] New VIP List Signup`,
        html: `
          <p>New subscriber from ${gitBranch} branch${!IS_PRODUCTION ? ' (TEST ENVIRONMENT)' : ''}:</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Language:</strong> ${lang}</p>
          <p><strong>Environment:</strong> ${IS_PRODUCTION ? 'Production' : 'Test'}</p>
        `,
      });
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Subscription successful' }),
    };
  } catch (error: any) {
    console.error('Error processing subscription:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'Failed to process subscription',
        details: error.message,
      }),
    };
  }
};

function getEmailSubject(lang: string, gitBranch: string): string {
  const isMainBranch = gitBranch === 'main' || gitBranch === 'master';
  const envSuffix = isMainBranch ? '' : ` [${gitBranch}]`;

  const subjects: Record<string, string> = {
    en: `Welcome to Best of You VIP List!${envSuffix}`,
    de: `Willkommen auf der Best of You VIP-Liste!${envSuffix}`,
    ar: `مرحباً بك في قائمة VIP الخاصة بـ Best of You!${envSuffix}`,
  };
  return subjects[lang] || subjects.en;
}

function getSubscriberEmail(lang: string, gitBranch: string, isMainBranch: boolean): string {
  const emails: Record<string, (isMain: boolean) => string> = {
    en: (isMain: boolean) => `
      <h1>Welcome to Best of You${!isMain ? ' [Test]' : ''}!</h1>
      <p>Thank you for joining our VIP list. You'll be the first to know when we launch!</p>
      ${!isMain ? '<p><em>This is a test environment. No further action is needed.</em></p>' : ''}
    `,
    de: (isMain: boolean) => `
      <h1>Willkommen bei Best of You${!isMain ? ' [Test]' : ''}!</h1>
      <p>Vielen Dank, dass Sie sich für unsere VIP-Liste angemeldet haben. Sie werden als Erster erfahren, wenn wir starten!</p>
      ${!isMain ? '<p><em>Dies ist eine Testumgebung. Es ist keine weitere Aktion erforderlich.</em></p>' : ''}
    `,
    ar: (isMain: boolean) => `
      <h1>مرحباً بكم في Best of You${!isMain ? ' [اختبار]' : ''}!</h1>
      <p>شكراً لانضمامك إلى قائمة VIP الخاصة بنا. ستكون أول من يعرف عندما نطلق!</p>
      ${!isMain ? '<p><em>هذه بيئة اختبار. لا يلزم اتخاذ أي إجراء آخر.</em></p>' : ''}
    `,
  };

  const template = emails[lang] || emails.en;
  return template(isMainBranch);
}

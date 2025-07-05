export const getConfirmationEmailHtml = (name: string, lang: string) => {
  const translations = {
    de: {
      subject: 'Vielen Dank für Ihre Anmeldung',
      greeting: (name: string) => `Hallo ${name},`,
      body: `vielen Dank für Ihr Interesse an Best of You Aesthetic. Wir freuen uns, Sie bald in unserer Klinik begrüßen zu dürfen.\n\nIhr Best of You Aesthetic Team`,
      footer: 'Diese E-Mail wurde automatisch versendet. Bitte antworten Sie nicht auf diese Nachricht.'
    },
    en: {
      subject: 'Thank you for your registration',
      greeting: (name: string) => `Hello ${name},`,
      body: `thank you for your interest in Best of You Aesthetic. We look forward to welcoming you to our clinic soon.\n\nYour Best of You Aesthetic Team`,
      footer: 'This email was sent automatically. Please do not reply to this message.'
    },
    ar: {
      subject: 'شكرا لتسجيلك',
      greeting: (name: string) => `مرحباً ${name}،`,
      body: `نشكرك على اهتمامك بـ Best of You Aesthetic. نتطلع إلى ترحيبك في عيادتنا قريباً.\n\nفريق Best of You Aesthetic`,
      footer: 'تم إرسال هذه الرسالة تلقائياً. يرجى عدم الرد على هذه الرسالة.'
    }
  };

  const t = translations[lang as keyof typeof translations] || translations.de;

  return `
    <!DOCTYPE html>
    <html dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${t.subject}</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .logo { max-width: 200px; height: auto; }
        .content { background-color: #f9f9f9; padding: 30px; border-radius: 8px; }
        .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #777; }
        .button {
          display: inline-block; 
          padding: 12px 24px; 
          background-color: #2563eb; 
          color: white; 
          text-decoration: none; 
          border-radius: 4px;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Best of You Aesthetic</h1>
        </div>
        
        <div class="content">
          <p>${t.greeting(name)}</p>
          <p>${t.body.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div class="footer">
          <p>${t.footer}</p>
          <p>© ${new Date().getFullYear()} Best of You Aesthetic. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const getConfirmationEmailText = (name: string, lang: string) => {
  const translations = {
    de: {
      greeting: (name: string) => `Hallo ${name},\n\n`,
      body: `vielen Dank für Ihr Interesse an Best of You Aesthetic. Wir freuen uns, Sie bald in unserer Klinik begrüßen zu dürfen.\n\nIhr Best of You Aesthetic Team\n\n`,
      footer: 'Diese E-Mail wurde automatisch versendet. Bitte antworten Sie nicht auf diese Nachricht.'
    },
    en: {
      greeting: (name: string) => `Hello ${name},\n\n`,
      body: `thank you for your interest in Best of You Aesthetic. We look forward to welcoming you to our clinic soon.\n\nYour Best of You Aesthetic Team\n\n`,
      footer: 'This email was sent automatically. Please do not reply to this message.'
    },
    ar: {
      greeting: (name: string) => `مرحباً ${name}،\n\n`,
      body: `نشكرك على اهتمامك بـ Best of You Aesthetic. نتطلع إلى ترحيبك في عيادتنا قريباً.\n\nفريق Best of You Aesthetic\n\n`,
      footer: 'تم إرسال هذه الرسالة تلقائياً. يرجى عدم الرد على هذه الرسالة.'
    }
  };

  const t = translations[lang as keyof typeof translations] || translations.en;
  return `${t.greeting(name)}${t.body}${t.footer}`;
};

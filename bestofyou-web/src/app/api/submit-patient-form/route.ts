import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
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
    const formData = await request.json();
    
    const {
      nachname,
      vorname,
      geburtsdatum,
      strasse,
      plz,
      ort,
      telefon,
      mobil,
      email,
      marketing,
      marketingSignature,
      datenschutz,
      datenschutzSignature,
    } = formData;

    // Validate required fields
    if (!nachname || !vorname || !geburtsdatum || !strasse || !plz || !ort || !telefon || !datenschutz || !datenschutzSignature) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate signatures
    if (marketing === 'ja' && !marketingSignature) {
      return NextResponse.json(
        { error: 'Marketing signature is required when consent is given' },
        { status: 400 }
      );
    }

    // Create submission timestamp
    const submittedAt = new Date().toISOString();
    const submittedAtLocal = new Date().toLocaleString('de-DE', {
      timeZone: 'Europe/Berlin',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    // Save to Supabase
    const { data: submission, error: dbError } = await supabaseAdmin
      .from('patient_forms')
      .insert([
        {
          nachname,
          vorname,
          geburtsdatum,
          strasse,
          plz,
          ort,
          telefon,
          mobil: mobil || null,
          email: email || null,
          marketing_consent: marketing === 'ja',
          marketing_signature: marketingSignature || null,
          datenschutz_accepted: datenschutz,
          datenschutz_signature: datenschutzSignature,
          submitted_at: submittedAt,
          ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || null,
          user_agent: request.headers.get('user-agent') || null,
        },
      ])
      .select()
      .single();

    if (dbError) {
      console.error('Supabase error:', dbError);
      throw new Error('Failed to save form to database');
    }

    console.log('Form saved to Supabase:', submission.id);

    // Send notification email to practice
    const notificationEmail = process.env.GBR_NOTIFICATION_EMAIL || 'info@bestofyou-aesthetic.de';
    const fromEmail = process.env.FROM_EMAIL || 'info@bestofyou-aesthetic.de';
    const fromName = 'Best of You Patientenformular';
    const mailjet = getMailjetClient();

    const notificationHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto;">
        <h2 style="color: #7A4D32; border-bottom: 2px solid #A89B6F; padding-bottom: 10px;">
          📋 Neuer Patientenaufnahmebogen
        </h2>
        
        <div style="background: #f8f8f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #555; margin-top: 0;">Persönliche Daten:</h3>
          <p><strong>Name:</strong> ${vorname} ${nachname}</p>
          <p><strong>Geburtsdatum:</strong> ${geburtsdatum}</p>
          <p><strong>Adresse:</strong> ${strasse}, ${plz} ${ort}</p>
          <p><strong>Telefon:</strong> ${telefon}</p>
          ${mobil ? `<p><strong>Mobil:</strong> ${mobil}</p>` : ''}
          ${email ? `<p><strong>Email:</strong> ${email}</p>` : ''}
          <p><strong>Eingereicht am:</strong> ${submittedAtLocal}</p>
        </div>

        <div style="background: ${marketing === 'ja' ? '#e3f2fd' : '#fff3e0'}; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid ${marketing === 'ja' ? '#2196F3' : '#FF9800'};">
          <h3 style="color: #555; margin-top: 0;">Marketing Einwilligung:</h3>
          <p><strong>${marketing === 'ja' ? '✅ JA - Möchte Beauty-Updates erhalten' : '❌ NEIN - Keine Updates gewünscht'}</strong></p>
          ${marketingSignature ? '<p>✍️ <em>Unterschrift vorhanden (siehe Anhang)</em></p>' : ''}
        </div>

        <div style="background: #fff9e6; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #FFA726;">
          <h3 style="color: #555; margin-top: 0;">Datenschutz:</h3>
          <p><strong>✅ Datenschutzerklärung akzeptiert</strong></p>
          <p>✍️ <em>Unterschrift vorhanden (siehe Anhang)</em></p>
        </div>

        <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #4CAF50;">
          <p><strong>📊 Datenbank-ID:</strong> ${submission.id}</p>
          <p style="font-size: 12px; color: #666;">
            Die Daten wurden sicher in der Supabase-Datenbank (EU-Server) gespeichert.
          </p>
        </div>
        
        <p style="font-size: 12px; color: #777; margin-top: 30px;">
          Dies ist eine automatische Benachrichtigung vom Best of You Patientenformular-System.
        </p>
      </div>
    `;

    const notificationText = `
      NEUER PATIENTENAUFNAHMEBOGEN
      ============================

      Persönliche Daten:
      ------------------
      Name: ${vorname} ${nachname}
      Geburtsdatum: ${geburtsdatum}
      Adresse: ${strasse}, ${plz} ${ort}
      Telefon: ${telefon}
      ${mobil ? `Mobil: ${mobil}` : ''}
      ${email ? `Email: ${email}` : ''}
      Eingereicht am: ${submittedAtLocal}

      Marketing Einwilligung:
      ----------------------
      ${marketing === 'ja' ? '✅ JA - Möchte Beauty-Updates erhalten' : '❌ NEIN - Keine Updates gewünscht'}
      ${marketingSignature ? 'Unterschrift: Vorhanden' : ''}

      Datenschutz:
      -----------
      ✅ Datenschutzerklärung akzeptiert
      ✍️ Unterschrift: Vorhanden

      Datenbank-ID: ${submission.id}
      Die Daten wurden sicher in der Supabase-Datenbank (EU-Server) gespeichert.

      ---
      Dies ist eine automatische Benachrichtigung vom Best of You Patientenformular-System.
    `;

    const emailResult = await mailjet
      .post('send', { version: 'v3.1' })
      .request({
        Messages: [
          {
            From: {
              Email: fromEmail,
              Name: fromName,
            },
            To: [
              {
                Email: notificationEmail,
                Name: 'Best of You Team',
              },
            ],
            Subject: `📋 Neuer Patient: ${vorname} ${nachname}`,
            TextPart: notificationText,
            HTMLPart: notificationHtml,
            CustomID: `patient-form-${submission.id}`,
          },
        ],
      });

    console.log('Patient form submitted and notification sent:', submission.id, emailResult.body);

    return NextResponse.json({
      success: true,
      message: 'Formular erfolgreich übermittelt',
      submissionId: submission.id,
    });
  } catch (error) {
    console.error('Error submitting patient form:', error);
    const errorMessage = error instanceof Error ? error.message : 'Failed to submit form';

    return NextResponse.json(
      {
        success: false,
        message: 'Fehler beim Übermitteln des Formulars',
        error: errorMessage,
        ...(process.env.NODE_ENV === 'development' && {
          details: error instanceof Error ? error.stack : JSON.stringify(error),
        }),
      },
      { status: 500 }
    );
  }
}


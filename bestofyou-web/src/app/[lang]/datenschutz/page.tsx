import { getAvailableLanguages, isLang } from '@/types/translations';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Generate all language routes but show German content for all
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    return null; // Will be handled by not-found
  }

  return (
    <div
      className="container mx-auto px-5 py-8 max-w-4xl sm:py-10 md:px-4 md:py-12 mt-32"
      dir="ltr"
    >
      <div className="mb-6 sm:mb-8 md:mb-10">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center text-brand-face hover:underline mb-4 sm:mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
          <span className="text-base sm:text-lg font-medium leading-relaxed">
            Zurück zur Startseite
          </span>
        </Link>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 text-slate-800 leading-tight">
          Datenschutzerklärung
        </h1>
      </div>

      <div className="prose prose-sm sm:prose-base max-w-none text-slate-700 leading-relaxed space-y-3 sm:space-y-4">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          1. Verantwortliche Stelle
        </h3>
        <p className="text-sm sm:text-base">
          Haddad & Shubei Management GbR
          <br />
          Am Michaelshof 4A, 3. OG
          <br />
          53177 Bonn
          <br />
          E-Mail: info@bestofyou-aesthetic.de
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          2. Allgemeine Hinweise zur Datenverarbeitung
        </h3>
        <p className="text-sm sm:text-base">
          Wir nehmen den Schutz Ihrer personenbezogenen Daten sehr ernst. Wir behandeln Ihre Daten
          vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser
          Datenschutzerklärung.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          3. Einsatz von Cookies und Diensten Dritter
        </h3>
        <p className="text-sm sm:text-base">
          Wir verwenden auf unserer Website Cookies und Dienste Dritter, um Ihre Erfahrung zu
          verbessern und zu verstehen, wie Sie unsere Website nutzen. Diese werden nur mit Ihrer
          ausdrücklichen Einwilligung geladen.
        </p>

        <h4 className="text-lg sm:text-xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          a) Google Analytics
        </h4>
        <p className="text-sm sm:text-base">
          Wir nutzen Google Analytics, um zu verstehen, wie Besucher unsere Website nutzen. Google
          Analytics verwendet Cookies, um Informationen über Ihre Nutzung der Website zu sammeln.
          Diese Daten werden anonymisiert verarbeitet und helfen uns dabei, unsere Website zu
          verbessern. Google Analytics wird nur geladen, wenn Sie der Verwendung von Cookies für
          Google Analytics ausdrücklich zustimmen.
        </p>

        <h4 className="text-lg sm:text-xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          b) Google Maps
        </h4>
        <p className="text-sm sm:text-base">
          Für die Anzeige der interaktiven Karte auf unserer Website verwenden wir Google Maps. Die
          Karte wird erst geladen, wenn Sie der Verwendung von Cookies für Google Maps ausdrücklich
          zustimmen. Weitere Informationen finden Sie in unserem Cookie-Hinweis und in der
          Datenschutzerklärung von Google.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          4. Erhebung und Verarbeitung personenbezogener Daten
        </h3>
        <b>a) Beim Besuch der Website</b>
        <p className="text-sm sm:text-base">
          Beim Besuch unserer Website erhebt unser Hosting-Dienstleister Vercel automatisch
          sogenannte Server-Logfiles. Diese beinhalten z. B.:
        </p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">IP-Adresse (ggf. anonymisiert)</li>
          <li className="pl-2">Datum und Uhrzeit des Zugriffs</li>
          <li className="pl-2">Browsertyp und Betriebssystem</li>
          <li className="pl-2">Referrer-URL</li>
        </ul>
        <p className="text-sm sm:text-base">
          Diese Daten dienen der technischen Bereitstellung und Sicherheit der Website und werden
          nicht zur Erstellung persönlicher Profile verwendet.
        </p>

        <b>b) Bei der Nutzung des Kontakt- bzw. Frühbucherformulars</b>
        <p className="text-sm sm:text-base">
          Wenn Sie unser Formular ausfüllen, erfassen wir folgende personenbezogene Daten:
        </p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">Name</li>
          <li className="pl-2">E-Mail-Adresse</li>
          <li className="pl-2">Ihre Nachricht (freiwillig)</li>
          <li className="pl-2">Zeitpunkt der Übermittlung</li>
        </ul>
        <p className="text-sm sm:text-base">
          Das Formular wird über Vercel API-Routen bereitgestellt. Die Daten werden verschlüsselt an
          uns übermittelt und von Vercel verarbeitet.
        </p>

        <b>c) E-Mail-Kommunikation mit Mailjet</b>
        <p className="text-sm sm:text-base">
          Für den Versand von Bestätigungs- oder Informations-E-Mails nutzen wir den Dienst Mailjet
          (mailjet.com). Dabei werden Ihre E-Mail-Adresse und ggf. Ihr Name an Mailjet übermittelt,
          um die Nachricht zustellen zu können.
          <br />
          Mailjet verarbeitet diese Daten auf Servern in der EU (Frankfurt). Die Übermittlung
          erfolgt auf Grundlage der DSGVO-konformen Verarbeitung, da Mailjet ein EU-basierter
          Dienstleister ist. Weitere Informationen finden Sie in der Datenschutzerklärung (
          <a
            href="https://www.mailjet.com/de/legal/privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.mailjet.com/de/legal/privacy-policy/
          </a>
          ) von Mailjet.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          5. Zwecke der Verarbeitung
        </h3>
        <p className="text-sm sm:text-base">Ihre Daten werden verarbeitet zu folgenden Zwecken:</p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">Beantwortung Ihrer Anfrage</li>
          <li className="pl-2">Mitteilung und Kommunikation</li>
          <li className="pl-2">Optimierung unserer Website</li>
          <li className="pl-2">Sicherstellung der Systemsicherheit</li>
        </ul>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          6. Rechtsgrundlagen
        </h3>
        <p className="text-sm sm:text-base">
          Die Verarbeitung Ihrer Daten erfolgt auf Grundlage von:
        </p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">
            Ihrer Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO (z. B. bei Formularnutzung)
          </li>
          <li className="pl-2">
            Unserem berechtigten Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO (z. B. technische
            Sicherheit, Webhosting)
          </li>
        </ul>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          7. Speicherdauer
        </h3>
        <p className="text-sm sm:text-base">
          Wir speichern Ihre Daten nur so lange, wie es für die genannten Zwecke erforderlich ist
          oder gesetzliche Aufbewahrungspflichten bestehen. Danach werden Ihre Daten gelöscht oder
          anonymisiert.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          8. Datenweitergabe
        </h3>
        <p className="text-sm sm:text-base">
          Eine Weitergabe Ihrer Daten an Dritte erfolgt nicht, es sei denn:
        </p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">Sie haben ausdrücklich eingewilligt, oder</li>
          <li className="pl-2">
            dies ist zur Erfüllung gesetzlicher Pflichten oder zur Vertragserfüllung erforderlich.
          </li>
        </ul>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          9. Ihre Rechte
        </h3>
        <p className="text-sm sm:text-base">Sie haben gemäß DSGVO folgende Rechte:</p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">Recht auf Auskunft (Art. 15 DSGVO)</li>
          <li className="pl-2">Recht auf Berichtigung (Art. 16 DSGVO)</li>
          <li className="pl-2">Recht auf Löschung (Art. 17 DSGVO)</li>
          <li className="pl-2">Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li className="pl-2">Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li className="pl-2">Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
          <li className="pl-2">Recht auf Widerruf einer Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p className="text-sm sm:text-base">
          Bitte wenden Sie sich dazu an: info@bestofyou-aesthetic.de
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          10. Beschwerderecht
        </h3>
        <p className="text-sm sm:text-base">
          Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen die
          DSGVO verstößt, haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu
          beschweren.
        </p>
        <p className="text-sm sm:text-base">
          Zuständig für Nordrhein-Westfalen:
          <br />
          Landesbeauftragte für Datenschutz und Informationsfreiheit NRW
          <br />
          Kavalleriestraße 2–4
          <br />
          40213 Düsseldorf
          <br />
          <a href="https://www.ldi.nrw.de" target="_blank" rel="noopener noreferrer">
            https://www.ldi.nrw.de
          </a>
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          11. Internationale Datenübermittlung
        </h3>
        <p className="text-sm sm:text-base">
          Unsere Website wird über Vercel gehostet, und wir nutzen Mailjet für den Versand von
          E-Mails. Vercel verarbeitet Daten auf Servern in der EU (Frankfurt), während Mailjet
          ebenfalls EU-basierte Server verwendet.
        </p>
        <p className="text-sm sm:text-base">
          Da unsere Hauptdienstleister (Vercel und Mailjet) EU-basierte Server verwenden, erfolgt
          keine Datenübermittlung in Drittländer. Alle personenbezogenen Daten werden innerhalb der
          Europäischen Union verarbeitet und gespeichert.
        </p>
        <p className="text-sm sm:text-base">
          Wir stellen sicher, dass alle unsere Dienstleister geeignete technische und
          organisatorische Maßnahmen zum Schutz Ihrer Daten einsetzen und DSGVO-konform arbeiten.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          12. Änderungen dieser Datenschutzerklärung
        </h3>
        <p className="text-sm sm:text-base">
          Wir behalten uns vor, diese Datenschutzerklärung bei Änderungen unserer Website, der
          Datenverarbeitung oder rechtlichen Vorgaben zu aktualisieren. Es gilt jeweils die
          aktuelle, auf dieser Seite veröffentlichte Version.
        </p>
      </div>
    </div>
  );
}

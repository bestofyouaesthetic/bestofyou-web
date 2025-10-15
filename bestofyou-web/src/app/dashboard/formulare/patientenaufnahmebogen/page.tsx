'use client';

import { useState, useEffect } from 'react';

export default function PatientenaufnahmebogenPage() {
  const [formData, setFormData] = useState({
    nachname: '',
    vorname: '',
    geburtsdatum: '',
    strasse: '',
    plz: '',
    ort: '',
    telefon: '',
    marketing: '', // 'ja' or 'nein'
    datenschutz: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    // Set time only on client side to avoid hydration mismatch
    setCurrentTime(new Date().toLocaleString('de-DE'));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };


  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nachname.trim()) newErrors.nachname = 'Nachname ist erforderlich';
    if (!formData.vorname.trim()) newErrors.vorname = 'Vorname ist erforderlich';
    if (!formData.geburtsdatum) newErrors.geburtsdatum = 'Geburtsdatum ist erforderlich';
    if (!formData.strasse.trim()) newErrors.strasse = 'Straße und Hausnummer sind erforderlich';
    if (!formData.plz.trim()) newErrors.plz = 'PLZ ist erforderlich';
    if (!formData.ort.trim()) newErrors.ort = 'Ort ist erforderlich';
    if (!formData.telefon.trim()) newErrors.telefon = 'Telefon ist erforderlich';
    if (!formData.marketing) newErrors.marketing = 'Bitte wählen Sie Ja oder Nein';
    if (!formData.datenschutz)
      newErrors.datenschutz = 'Datenschutzerklärung muss akzeptiert werden';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to first error
      const firstErrorField = document.querySelector('.border-red-500');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit to Vercel API route
      const response = await fetch('/api/submit-patient-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Fehler beim Übermitteln');
      }

      alert('✅ Formular erfolgreich übermittelt!\n\nIhre Daten wurden sicher gespeichert und wir haben eine Benachrichtigung erhalten.');

      // Reset form
      setFormData({
        nachname: '',
        vorname: '',
        geburtsdatum: '',
        strasse: '',
        plz: '',
        ort: '',
        telefon: '',
        marketing: '',
        datenschutz: false,
      });
      setErrors({});
    } catch (error) {
      console.error('Form submission error:', error);
      alert('❌ Fehler beim Übermitteln des Formulars.\n\nBitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 font-sans print:bg-white print:p-0">
      {/* Action Buttons */}
      <div className="fixed top-4 right-4 z-[1000] print:hidden">
        <button
          onClick={handlePrint}
          className="bg-gray-600 text-white px-4 py-2 rounded font-medium hover:bg-gray-700 transition-colors text-sm"
        >
          🖨️ Drucken
        </button>
      </div>

      {/* Form Page - Plain Document Style */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-[210mm] bg-white mx-auto p-8 print:p-0 print:shadow-none print:max-h-[277mm] print:bg-transparent print:max-w-none print:w-full"
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6 print:mb-4 print:p-[10mm] print:pt-[10mm]">
          <div className="flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo_canva.svg"
              alt="Best of You Logo"
              className="h-12 w-auto print:h-10"
            />
          </div>
          <div className="text-center flex-1">
            <h1 className="text-lg font-bold text-black mb-2 print:text-base print:mb-1">
              PATIENTENAUFNAHMEBOGEN
            </h1>
            <p className="text-sm text-black print:text-xs">
              Best of You Aesthetics
            </p>
          </div>
          <div className="flex-shrink-0 w-12 print:w-10"></div>
        </div>

        {/* Personal Data Section */}
        <div className="mb-4 print:mb-3 print:px-[10mm]">
          <h3 className="text-sm font-bold text-black mb-3 print:text-xs print:mb-2">PERSÖNLICHE DATEN</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-3 print:gap-2 print:mb-2">
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Nachname*</label>
              <input
                type="text"
                value={formData.nachname}
                onChange={e => handleInputChange('nachname', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Vorname*</label>
              <input
                type="text"
                value={formData.vorname}
                onChange={e => handleInputChange('vorname', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3 print:gap-2 print:mb-2">
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Geburtsdatum*</label>
              <input
                type="date"
                value={formData.geburtsdatum}
                onChange={e => handleInputChange('geburtsdatum', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                style={{ colorScheme: 'light' }}
                required
              />
            </div>
            <div></div>
          </div>
        </div>

        {/* Contact Data Section */}
        <div className="mb-4 print:mb-3 print:px-[10mm]">
          <h3 className="text-sm font-bold text-black mb-3 print:text-xs print:mb-2">KONTAKTDATEN</h3>
          
          <div className="mb-3 print:mb-2">
            <label className="block text-sm text-black mb-1 print:text-xs">Straße, Hausnummer*</label>
            <input
              type="text"
              value={formData.strasse}
              onChange={e => handleInputChange('strasse', e.target.value)}
              className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4 mb-3 print:gap-2 print:mb-2">
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">PLZ*</label>
              <input
                type="text"
                value={formData.plz}
                onChange={e => handleInputChange('plz', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Ort*</label>
              <input
                type="text"
                value={formData.ort}
                onChange={e => handleInputChange('ort', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Telefon*</label>
              <input
                type="tel"
                value={formData.telefon}
                onChange={e => handleInputChange('telefon', e.target.value)}
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 print:gap-2">
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">Mobil (optional)</label>
              <input
                type="tel"
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
              />
            </div>
            <div>
              <label className="block text-sm text-black mb-1 print:text-xs">E-Mail (optional)</label>
              <input
                type="email"
                className="w-full border-b border-black px-1 py-1 text-sm focus:outline-none print:text-xs"
              />
            </div>
          </div>
        </div>

        {/* Marketing Permission Section */}
        <div className="mb-4 print:mb-3 print:px-[10mm]">
          <h3 className="text-sm font-bold text-black mb-2 print:text-xs print:mb-1">MARKETING-EINVERSTÄNDNIS</h3>
          
          <p className="text-sm text-black mb-3 print:text-xs print:mb-2">
            Ich möchte über exklusive Angebote, neue Behandlungen und Beauty-Trends informiert werden:
          </p>
          
          <div className="flex gap-6 print:gap-4">
            <div className="flex items-center gap-2">
              <input
                type="radio"
                id="marketing-ja"
                name="marketing"
                value="ja"
                checked={formData.marketing === 'ja'}
                onChange={e => handleInputChange('marketing', e.target.value)}
                className="w-4 h-4 print:w-3 print:h-3"
              />
              <label htmlFor="marketing-ja" className="text-sm text-black print:text-xs">
                Ja
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="radio"
                id="marketing-nein"
                name="marketing"
                value="nein"
                checked={formData.marketing === 'nein'}
                onChange={e => handleInputChange('marketing', e.target.value)}
                className="w-4 h-4 print:w-3 print:h-3"
              />
              <label htmlFor="marketing-nein" className="text-sm text-black print:text-xs">
                Nein
              </label>
            </div>
          </div>
        </div>

        {/* Marketing Permission Signature Block */}
        {formData.marketing === 'ja' && (
          <div className="mb-4 print:mb-3 border border-gray-300 p-3 print:p-2 print:mx-[10mm]">
            <p className="text-sm font-bold text-black mb-2 print:text-xs print:mb-1">
              Einverständniserklärung für Beauty-Updates*
            </p>
            
            <div className="mb-2 print:mb-1">
              <label className="block text-sm text-black mb-1 print:text-xs">Unterschrift*</label>
              <div className="border-b border-black h-6 print:h-4"></div>
            </div>
            
            <div className="flex justify-between text-sm text-black print:text-xs">
              <span>Datum: _______________</span>
              <span>Mit Unterschrift bestätige ich mein Einverständnis.*</span>
            </div>
          </div>
        )}

        {/* Data Processing Consent Section */}
        <div className="mb-4 print:mb-3 print:px-[10mm]">
          <h3 className="text-sm font-bold text-black mb-2 print:text-xs print:mb-1">DATENSCHUTZ & EINWILLIGUNG</h3>
          
          <p className="text-sm text-black mb-2 print:text-xs print:mb-1">
            Ich bin einverstanden, dass Best of You Aesthetics meine Daten zur Pflege der Kontaktdaten, 
            Erfüllung des Behandlungsvertrags und Erstellung von Behandlungsberichten verwendet.
          </p>
          
          <p className="text-sm text-black mb-2 print:text-xs print:mb-1">
            Ich bin darauf hingewiesen worden, dass die Datenverarbeitung DSGVO-konform erfolgt, 
            ich jederzeit Auskunft, Berichtigung oder Löschung verlangen kann und diese Einwilligung 
            jederzeit widerrufen kann.
          </p>
          
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="datenschutz"
              checked={formData.datenschutz}
              onChange={e => handleInputChange('datenschutz', e.target.checked)}
              className="w-4 h-4 print:w-3 print:h-3"
              required
            />
            <label htmlFor="datenschutz" className="text-sm text-black print:text-xs">
              Ich habe die Datenschutzerklärung zur Kenntnis genommen und stimme der Verarbeitung zu.*
            </label>
          </div>
        </div>


        {/* Signature Area */}
        <div className="mt-4 border border-gray-300 p-3 print:p-2 print:mt-3 print:mx-[10mm]">
          <p className="text-sm font-bold text-black mb-2 print:text-xs print:mb-1">
            UNTERSCHRIFT PATIENT/IN*
          </p>
          
          <div className="mb-2 print:mb-1">
            <div className="border-b border-black h-6 print:h-4"></div>
          </div>
          
          <div className="flex justify-between text-sm text-black print:text-xs">
            <span>Datum: _______________</span>
            <span>Mit Unterschrift bestätige ich die Kenntnisnahme der Datenschutzerklärung.*</span>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-6 pt-3 border-t border-gray-300 print:mt-4 print:pt-2 print:px-[10mm] print:pb-[10mm]">
          <div className="flex justify-between items-end">
            <div className="text-left">
              <div className="text-xs font-bold text-black mb-1 print:text-xs">BANKVERBINDUNG</div>
              <div className="text-xs text-black print:text-xs">
                FINOM PAYMENTS • IBAN: DE78 1001 8000 0150 6243 19 • BIC: FNOMDEB2
              </div>
              <div className="text-xs text-black print:text-xs">
                Empfänger: Haddad & Shubei Management GbR
              </div>
              <div className="text-xs text-black mt-2 print:text-xs print:mt-1">
                Best of You Aesthetics • Am Michaelshof 4A, 3. OG, 53177 Bonn
              </div>
              <div className="text-xs text-black print:text-xs">
                Tel: _________________ • E-Mail: info@bestofyou-aesthetic.de
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-black mb-1 print:text-xs">FOLLOW US</div>
              <div className="text-xs font-bold text-black mb-1 print:text-xs">Instagram</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/instagramQR.png"
                alt="Instagram QR Code @BESTOFYOU_AESTHETIC"
                className="w-16 h-16 mx-auto print:w-12 print:h-12"
              />
            </div>
          </div>
        </div>

      </form>

      <style jsx global>{`
        input[type='date']:not(:focus):not(:valid) {
          color: transparent;
        }
        input[type='date']:not(:focus):not(:valid)::-webkit-datetime-edit {
          color: transparent;
        }
        input[type='date']:focus::-webkit-datetime-edit {
          color: inherit;
        }
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact;
            color-adjust: exact;
            margin: 0;
            padding: 0;
          }
          .print\\:break-inside-avoid {
            break-inside: avoid;
          }
          * {
            -webkit-print-color-adjust: exact !important;
            color-adjust: exact !important;
          }
          html, body {
            height: 100%;
            overflow: hidden;
          }
          @page {
            @top-left {
              content: "";
            }
            @top-right {
              content: "";
            }
            @bottom-left {
              content: "";
            }
            @bottom-right {
              content: "";
            }
            @bottom-center {
              content: "";
            }
            @top-center {
              content: "";
            }
          }
        }
      `}</style>
    </div>
  );
}

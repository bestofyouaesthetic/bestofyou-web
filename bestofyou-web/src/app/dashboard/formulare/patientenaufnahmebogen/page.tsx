'use client';

import { useState, useRef, useEffect } from 'react';
import SignatureCanvas from 'react-signature-canvas';

export default function PatientenaufnahmebogenPage() {
  const marketingSignatureRef = useRef<SignatureCanvas>(null);
  const datenschutzSignatureRef = useRef<SignatureCanvas>(null);
  const [formData, setFormData] = useState({
    nachname: '',
    vorname: '',
    geburtsdatum: '',
    strasse: '',
    plz: '',
    ort: '',
    telefon: '',
    marketing: '', // 'ja' or 'nein'
    marketingSignature: '', // Base64 image data URL
    datenschutz: false,
    datenschutzSignature: '', // Base64 image data URL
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

  const saveMarketingSignature = () => {
    if (marketingSignatureRef.current) {
      const dataURL = marketingSignatureRef.current.toDataURL();
      setFormData(prev => ({ ...prev, marketingSignature: dataURL }));
      // Clear error when signature is drawn
      if (errors.marketingSignature) {
        setErrors(prev => ({ ...prev, marketingSignature: '' }));
      }
    }
  };

  const clearMarketingSignature = () => {
    if (marketingSignatureRef.current) {
      marketingSignatureRef.current.clear();
      setFormData(prev => ({ ...prev, marketingSignature: '' }));
    }
  };

  const saveDatenschutzSignature = () => {
    if (datenschutzSignatureRef.current) {
      const dataURL = datenschutzSignatureRef.current.toDataURL();
      setFormData(prev => ({ ...prev, datenschutzSignature: dataURL }));
      // Clear error when signature is drawn
      if (errors.datenschutzSignature) {
        setErrors(prev => ({ ...prev, datenschutzSignature: '' }));
      }
    }
  };

  const clearDatenschutzSignature = () => {
    if (datenschutzSignatureRef.current) {
      datenschutzSignatureRef.current.clear();
      setFormData(prev => ({ ...prev, datenschutzSignature: '' }));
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
    if (formData.marketing === 'ja' && !formData.marketingSignature.trim())
      newErrors.marketingSignature = 'Unterschrift ist erforderlich';
    if (!formData.datenschutz)
      newErrors.datenschutz = 'Datenschutzerklärung muss akzeptiert werden';
    if (!formData.datenschutzSignature.trim())
      newErrors.datenschutzSignature = 'Unterschrift ist erforderlich';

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

      alert(
        '✅ Formular erfolgreich übermittelt!\n\nIhre Daten wurden sicher gespeichert und wir haben eine Benachrichtigung erhalten.'
      );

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
        marketingSignature: '',
        datenschutz: false,
        datenschutzSignature: '',
      });
      setErrors({});

      // Clear signature canvases
      if (marketingSignatureRef.current) {
        marketingSignatureRef.current.clear();
      }
      if (datenschutzSignatureRef.current) {
        datenschutzSignatureRef.current.clear();
      }
    } catch (error) {
      console.error('Form submission error:', error);
      alert(
        '❌ Fehler beim Übermitteln des Formulars.\n\nBitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-2 sm:p-4 md:p-5 font-sans">
      {/* Action Buttons - Mobile Optimized */}
      <div className="fixed top-2 right-2 sm:top-4 sm:right-4 z-[1000] print:hidden">
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={handlePrint}
            className="bg-[#c7a97c] text-white px-3 py-2 sm:px-6 sm:py-3 rounded-lg font-medium hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors duration-200 text-xs sm:text-sm md:text-base"
          >
            🖨️ Drucken
          </button>
        </div>
      </div>

      {/* Form Page - Responsive */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-[210mm] min-h-[297mm] bg-white mx-auto p-4 sm:p-6 md:p-[20mm] shadow-lg print:shadow-none print:p-[20mm]"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-6 border-b-2 border-[#A89B6F] pb-4">
          <div className="mb-4 sm:mb-0 sm:mr-6 flex-shrink-0 self-start sm:self-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo_canva.svg"
              alt="Best of You Logo"
              className="h-12 sm:h-16 w-auto filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 tracking-tight">
              Patientenaufnahmebogen
            </h1>
            <p className="text-xs sm:text-sm text-gray-700 font-light leading-relaxed">
              Vielen Dank, dass Sie sich für{' '}
              <span className="font-semibold text-[#7A4D32]">Best of You Aesthetics</span>{' '}
              entschieden haben. Zur reibungslosen organisatorischen Abwicklung benötigen wir Ihre
              persönlichen Daten. Alle Angaben werden vertraulich behandelt und nur für die
              Behandlung verwendet.
            </p>
          </div>
        </div>

        {/* Personal Data Section */}
        <div className="mb-5">
          <div className="border-b-2 border-[#A89B6F] pb-2 mb-4">
            <h3 className="text-base font-semibold text-[#7A4D32]">Persönliche Daten</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Nachname*</label>
              <input
                type="text"
                value={formData.nachname}
                onChange={e => handleInputChange('nachname', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.nachname ? 'border-red-500' : ''}`}
                required
              />
              {errors.nachname && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.nachname}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Vorname*</label>
              <input
                type="text"
                value={formData.vorname}
                onChange={e => handleInputChange('vorname', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.vorname ? 'border-red-500' : ''}`}
                required
              />
              {errors.vorname && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.vorname}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Geburtsdatum*</label>
              <input
                type="date"
                value={formData.geburtsdatum}
                onChange={e => handleInputChange('geburtsdatum', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.geburtsdatum ? 'border-red-500' : ''}`}
                style={{ colorScheme: 'light' }}
                required
              />
              {errors.geburtsdatum && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.geburtsdatum}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Contact Data Section */}
        <div className="mb-5">
          <div className="border-b-2 border-[#A89B6F] pb-2 mb-4">
            <h3 className="text-base font-semibold text-[#7A4D32]">Kontaktdaten</h3>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Straße, Hausnummer*</label>
              <input
                type="text"
                value={formData.strasse}
                onChange={e => handleInputChange('strasse', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.strasse ? 'border-red-500' : ''}`}
                required
              />
              {errors.strasse && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.strasse}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">PLZ*</label>
              <input
                type="text"
                value={formData.plz}
                onChange={e => handleInputChange('plz', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.plz ? 'border-red-500' : ''}`}
                required
              />
              {errors.plz && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.plz}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Ort*</label>
              <input
                type="text"
                value={formData.ort}
                onChange={e => handleInputChange('ort', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.ort ? 'border-red-500' : ''}`}
                required
              />
              {errors.ort && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.ort}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Telefon*</label>
              <input
                type="tel"
                value={formData.telefon}
                onChange={e => handleInputChange('telefon', e.target.value)}
                className={`border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F] ${errors.telefon ? 'border-red-500' : ''}`}
                required
              />
              {errors.telefon && (
                <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.telefon}
                </span>
              )}
            </div>
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-500 mb-1">Mobil (optional)</label>
              <input
                type="tel"
                className="border-b border-gray-300 px-0.5 py-2 text-base focus:outline-none focus:border-[#A89B6F]"
              />
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-500 mb-1">E-Mail (optional)</label>
              <input
                type="email"
                className="border-b border-gray-300 px-0.5 py-1 text-base focus:outline-none focus:border-[#A89B6F]"
              />
            </div>
          </div>
        </div>

        {/* Marketing Permission Section */}
        <div className="mb-5">
          <div className="border-b-2 border-[#A89B6F] pb-2 mb-4">
            <h3 className="text-lg font-semibold text-[#7A4D32] mb-2 flex items-center gap-2">
              ✨ Exklusive Beauty-Updates*
            </h3>
            <p className="text-sm font-light leading-relaxed text-gray-700">
              Verpassen Sie keine unserer exklusiven Angebote, neuesten Behandlungen und
              Beauty-Trends. Erhalten Sie als Erste/r Zugang zu Sonderaktionen und limitierten
              Terminen.
            </p>
          </div>

          <div className="bg-[#fdfaf5] border-l-4 border-[#A89B6F] p-4 mb-4">
            <p className="text-sm text-gray-700 font-light mb-3 leading-relaxed">
              <strong>Was Sie erwartet:</strong>
              <br />
              • Exklusive Rabatte und Sonderangebote
              <br />
              • Erste Infos über neue Behandlungen
              <br />
              • Beauty-Tipps von unseren Experten
              <br />• Einladungen zu VIP-Events
            </p>
            <div className="flex gap-6 flex-wrap">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  id="marketing-ja"
                  name="marketing"
                  value="ja"
                  checked={formData.marketing === 'ja'}
                  onChange={e => handleInputChange('marketing', e.target.value)}
                  className="w-4 h-4 text-[#A89B6F]"
                />
                <label htmlFor="marketing-ja" className="text-sm font-medium text-gray-700">
                  Ja, ich möchte informiert werden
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
                  className="w-4 h-4 text-[#A89B6F]"
                />
                <label htmlFor="marketing-nein" className="text-sm font-medium text-gray-600">
                  Nein, danke
                </label>
              </div>
            </div>
          </div>
          {errors.marketing && (
            <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
              ⚠️ {errors.marketing}
            </span>
          )}
        </div>

        {/* Marketing Permission Signature Block */}
        {formData.marketing === 'ja' && (
          <div className="mb-6 bg-blue-50 border-2 border-blue-200 p-4 rounded print:break-inside-avoid">
            <div className="text-center mb-4">
              <p className="text-base font-semibold text-[#7A4D32] mb-2">
                Einverständniserklärung für Beauty-Updates*
              </p>
              <p className="text-xs text-gray-600">
                Bitte unterschreiben Sie unten mit Finger/Maus
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-700 font-medium block mb-2">
                  Unterschrift* (zeichnen Sie Ihre Unterschrift)
                </label>
                <div className="border-2 border-gray-400 rounded bg-white relative">
                  <SignatureCanvas
                    ref={marketingSignatureRef}
                    onEnd={saveMarketingSignature}
                    canvasProps={{
                      className: 'w-full h-32 sm:h-40 touch-none',
                      style: { touchAction: 'none' },
                    }}
                    backgroundColor="white"
                  />
                  {!formData.marketingSignature && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-400 text-sm">
                      Unterschrift hier zeichnen
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={clearMarketingSignature}
                  className="mt-2 px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors print:hidden"
                >
                  ✗ Unterschrift löschen
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="font-medium">Zeitstempel:</span>
                <span>{currentTime}</span>
              </div>

              <div className="bg-white p-3 rounded border-l-4 border-blue-500">
                <p className="text-xs text-gray-700 leading-relaxed">
                  <span className="font-semibold">Rechtshinweis:</span> Mit Ihrer Unterschrift
                  bestätigen Sie, dass diese als rechtsverbindliche elektronische Unterschrift gilt.
                </p>
              </div>

              {errors.marketingSignature && (
                <span className="text-red-600 text-sm block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                  ⚠️ {errors.marketingSignature}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Data Processing Consent Section */}
        <div className="mb-5">
          <h3 className="text-base font-semibold text-[#7A4D32] mb-3">
            Einwilligungserklärung in die Datenverarbeitung
          </h3>
          <p className="text-sm text-gray-700 font-light mb-3 leading-relaxed">
            Ich bin einverstanden, dass durch{' '}
            <span className="font-semibold text-[#7A4D32]">Best of You Aesthetics</span> meine Daten
            zu folgenden Zwecken erhoben, verarbeitet und genutzt werden: Zur Pflege der
            Kontaktdaten, der Erfüllung des Behandlungsvertrags, zum Erstellen von
            Behandlungsberichten und Arztbriefen. Ich bin darauf hingewiesen worden, dass:
          </p>
          <ul className="text-sm text-gray-700 font-light mb-3 space-y-1">
            <li>
              • Die Erhebung, Verarbeitung, Nutzung und Übertragung personenbezogener Daten in
              Übereinstimmung mit DSGVO und BDSG erfolgt.
            </li>
            <li>• Die Datenerhebung, -verarbeitung und -nutzung auf freiwilliger Basis erfolgt.</li>
            <li>
              • Ich jederzeit Auskunft über die zu meiner Person gespeicherten Daten verlangen kann.
            </li>
            <li>
              • Ich jederzeit die Berichtigung, Löschung oder Sperrung einzelner personenbezogener
              Daten verlangen kann.
            </li>
            <li>
              • Ich diese Einwilligungserklärung jederzeit mit Wirkung für die Zukunft widerrufen
              kann.
            </li>
          </ul>
          <p className="text-sm text-gray-700 font-light mb-3 leading-relaxed">
            Der Widerruf erfolgt schriftlich an:{' '}
            <span className="font-semibold text-[#7A4D32]">Best of You Aesthetics</span>, Am
            Michaelshof 4A, 3. OG, 53177 Bonn. Nach Ablauf der gesetzlichen Aufbewahrungsfristen
            werden die Daten gelöscht. Die Praxis wird den Widerruf an Dritte weiterleiten, die dann
            ebenfalls die Daten löschen.
          </p>
        </div>

        {/* Privacy & Consent Section */}
        <div className="mb-5">
          <div className="border-b-2 border-[#A89B6F] pb-2 mb-4">
            <h3 className="text-base font-semibold text-[#7A4D32]">Datenschutz & Einwilligung</h3>
          </div>

          <div className="flex gap-5 flex-wrap">
            <div className="flex items-center gap-1">
              <input
                type="checkbox"
                id="datenschutz"
                checked={formData.datenschutz}
                onChange={e => handleInputChange('datenschutz', e.target.checked)}
                className={`w-4 h-4 ${errors.datenschutz ? 'border-red-500' : ''}`}
                required
              />
              <label htmlFor="datenschutz" className="text-xs font-medium">
                Ich habe die Datenschutzerklärung zur Kenntnis genommen und stimme der Verarbeitung
                meiner Kontaktdaten zu.*
              </label>
            </div>
          </div>
          {errors.datenschutz && (
            <span className="text-red-600 text-sm mt-2 block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
              ⚠️ {errors.datenschutz}
            </span>
          )}
        </div>

        {/* Signature Area */}
        <div className="mt-10 bg-amber-50 border-2 border-amber-200 p-4 rounded print:break-inside-avoid">
          <div className="text-center mb-4">
            <p className="text-base font-semibold text-[#7A4D32] mb-2">
              Rechtsverbindliche Unterschrift erforderlich*
            </p>
            <p className="text-xs text-gray-600">Bitte unterschreiben Sie unten mit Finger/Maus</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-700 font-medium block mb-2">
                Unterschrift Patient/in* (zeichnen Sie Ihre Unterschrift)
              </label>
              <div className="border-2 border-gray-400 rounded bg-white relative">
                <SignatureCanvas
                  ref={datenschutzSignatureRef}
                  onEnd={saveDatenschutzSignature}
                  canvasProps={{
                    className: 'w-full h-32 sm:h-40 touch-none',
                    style: { touchAction: 'none' },
                  }}
                  backgroundColor="white"
                />
                {!formData.datenschutzSignature && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-gray-400 text-sm">
                    Unterschrift hier zeichnen
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={clearDatenschutzSignature}
                className="mt-2 px-4 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors print:hidden"
              >
                ✗ Unterschrift löschen
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span className="font-medium">Zeitstempel:</span>
              <span>{currentTime}</span>
            </div>

            <div className="bg-white p-3 rounded border-l-4 border-amber-500">
              <p className="text-xs text-gray-700 leading-relaxed">
                <span className="font-semibold">Rechtshinweis:</span> Mit Ihrer Unterschrift
                bestätigen Sie, dass diese als rechtsverbindliche elektronische Unterschrift gilt
                und die gleiche rechtliche Wirkung wie eine handschriftliche Unterschrift hat.
              </p>
            </div>

            {errors.datenschutzSignature && (
              <span className="text-red-600 text-sm block font-semibold bg-red-50 p-2 rounded border-l-4 border-red-500">
                ⚠️ {errors.datenschutzSignature}
              </span>
            )}
          </div>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mt-8 pt-4 border-t border-gray-200 gap-6">
          <div className="text-xs text-gray-600">
            <div className="font-semibold mb-1 text-[#7A4D32]">Best of You Aesthetics</div>
            <div>Telefon: ___________________</div>
            <div>E-Mail: info@bestofyou-aesthetic.de</div>
            <div className="mt-2">
              <div className="font-medium">Bankverbindung:</div>
              <div>FINOM PAYMENTS</div>
              <div>IBAN: DE78 1001 8000 0150 6243 19</div>
              <div>BIC: FNOMDEB2</div>
              <div>Empfänger: Haddad & Shubei Management GbR</div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-600 mb-2">FOLLOW US ON</div>
            <div className="text-sm font-semibold text-[#7A4D32] mb-2">Instagram</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/instagramQR.png"
              alt="Instagram QR Code @BESTOFYOU_AESTHETIC"
              className="w-[150px] h-[150px] mx-auto rounded-lg"
            />
          </div>
        </div>

        <div className="text-center mt-4 text-xs text-gray-600">www.bestofyou-aesthetic.de</div>

        {/* Submit Button - Mobile Optimized */}
        <div className="mt-8 text-center print:hidden">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto bg-[#A89B6F] text-white px-6 sm:px-8 py-3 rounded-lg font-medium hover:bg-[#c7a97c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 text-sm sm:text-base"
          >
            {isSubmitting ? 'Wird übermittelt...' : 'Formular absenden'}
          </button>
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
        }
      `}</style>
    </div>
  );
}

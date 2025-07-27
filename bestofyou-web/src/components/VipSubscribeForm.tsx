'use client';

import React, { useState, useEffect } from 'react';
import { User, Mail, Loader2, Globe } from 'lucide-react';
import Link from 'next/link';
import { previewTranslations } from '@/translations/preview';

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

const FORM_NAME = 'vip-subscribe';

interface VipSubscribeFormProps {
  lang: string;
  sourcePath?: string;
  customTitle?: string;
  customDescription?: string;
}

export default function VipSubscribeForm({
  lang,
  sourcePath,
  customTitle,
  customDescription,
}: VipSubscribeFormProps) {
  // Get translations based on language
  const t = previewTranslations[lang as keyof typeof previewTranslations] || previewTranslations.de;
  const formName = FORM_NAME;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(false);
  type FormStatus = 'idle' | 'loading' | 'success' | 'error';
  type FormState = {
    status: FormStatus;
    message: string;
    error: string | null;
  };

  const [formState, setFormState] = useState<FormState>({
    status: 'idle',
    message: '',
    error: null,
  });

  const [geoState, setGeoState] = useState<{
    country: string | null;
    isLoading: boolean;
    isEuropean: boolean | null;
  }>({
    country: null,
    isLoading: true,
    isEuropean: null,
  });

  // Check user's country on component mount
  useEffect(() => {
    const checkCountry = async () => {
      try {
        // First check if we have a country in cookies (set by edge function)
        const countryFromCookie = document.cookie
          .split('; ')
          .find(row => row.startsWith('nf_country='))
          ?.split('=')[1];

        if (countryFromCookie) {
          const isEuro = EUROPEAN_COUNTRIES.includes(countryFromCookie);
          setGeoState({
            country: countryFromCookie,
            isEuropean: isEuro,
            isLoading: false,
          });
          return;
        }

        // Fallback: Try to get country from geolocation API
        // Skip country detection in development to avoid CORS issues
        if (process.env.NODE_ENV === 'development') {
          setGeoState({
            country: null,
            isEuropean: true,
            isLoading: false,
          });
          return;
        }

        try {
          const response = await fetch('https://ipapi.co/country/');
          if (response.ok) {
            const countryCode = (await response.text()).trim();
            const isEuro = EUROPEAN_COUNTRIES.includes(countryCode);
            setGeoState({
              country: countryCode,
              isEuropean: isEuro,
              isLoading: false,
            });
          } else {
            // If we can't determine country, default to allowing submission
            // but the server will still validate
            setGeoState({
              country: null,
              isEuropean: true,
              isLoading: false,
            });
          }
        } catch {
          // If fetch fails, default to allowing submission
          setGeoState({
            country: null,
            isEuropean: true,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error('Error detecting country:', error);
        setGeoState(prev => ({
          ...prev,
          isLoading: false,
          // Default to allowing submission if we can't determine country
          isEuropean: true,
        }));
      }
    };

    checkCountry();
  }, []);

  // Helper to update form state
  const setFormStatus = (status: FormStatus, message: string = '', error: string | null = null) => {
    setFormState(prev => ({
      ...prev,
      status,
      message,
      error: error !== null ? error : prev.error,
    }));
  };

  // Helper to check if form is submitting
  const isSubmitting = formState.status === 'loading';

  // Helper to check if form is in error state
  const isError = formState.status === 'error';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!consent) {
      setFormStatus('error', t.consentRequired);
      return;
    }

    // Check country before proceeding with submission
    if (geoState.isLoading) {
      setFormStatus('error', 'Please wait while we check your location...');
      return;
    }

    // Explicitly check if user is not from Europe
    if (geoState.isEuropean === false) {
      setFormStatus('error', 'This service is currently only available to European residents.');
      return;
    }

    setFormStatus('loading');

    try {
      // First, try to send email (which also validates country on the server side)
      const emailResponse = await fetch('/.netlify/functions/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Forward the country header if we have it
          ...(geoState.country && { 'x-country': geoState.country }),
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          comment: comment ? comment.trim() : '',
          lang: lang, // Pass the user's language preference
          sourcePath: sourcePath || window.location.pathname, // Pass the source path
        }),
      });

      // Handle server-side country validation
      if (emailResponse.status === 403) {
        const errorData = await emailResponse.json();
        throw new Error(errorData.error || 'This service is not available in your country.');
      }

      const emailResult = await emailResponse.json();

      if (!emailResponse.ok || emailResult.error) {
        console.error('Email sending failed:', emailResult);
        throw new Error(emailResult.error || 'Failed to send confirmation email');
      }

      // Only submit to Netlify form if email was sent successfully
      const params = new URLSearchParams();
      params.append('form-name', formName);
      params.append('name', name);
      params.append('email', email);
      if (comment) params.append('comment', comment);
      params.append('consent', consent ? 'yes' : 'no');
      params.append('sourcePath', sourcePath || window.location.pathname);

      // In development, mock the Netlify form submission
      if (process.env.NODE_ENV === 'development') {
        console.log('Form submitted (mocked):', params.toString());
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
      } else {
        // Submit to Netlify in production
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString(),
        });

        if (!response.ok) {
          throw new Error('Form submission failed');
        }
      }

      // Send notification to GbR team (don't wait for this to complete)
      fetch('/.netlify/functions/form-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          comment: comment ? comment.trim() : '',
          lang: lang,
          sourcePath: sourcePath || window.location.pathname,
        }),
      }).catch(error => {
        // Log error but don't fail the form submission
        console.error('Failed to send notification:', error);
      });

      // If we get here, everything was successful
      setFormStatus('success', t.success);

      // Reset form
      setName('');
      setEmail('');
      setComment('');
      setConsent(false);
    } catch (error) {
      console.error('Form submission error:', error);
      setFormStatus(
        'error',
        'Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut.',
        'Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut.'
      );
    }
  };

  if (formState.status === 'success') {
    // Show loading state while detecting country
    if (geoState.isLoading) {
      return (
        <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 text-gray-500 animate-spin" />
            <span className="ml-3 text-gray-600">Checking availability in your region...</span>
          </div>
        </div>
      );
    }

    // Show not available message for non-European countries
    if (geoState.isEuropean === false) {
      return (
        <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Globe className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="mb-2 text-lg font-medium text-gray-900">Service Not Available</h3>
            <p className="mb-4 text-gray-600">
              We&apos;re currently only accepting VIP registrations from European residents.
            </p>
            {geoState.country && (
              <p className="text-sm text-gray-500">(Detected country: {geoState.country})</p>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20">
        <div className="text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h3 className="text-2xl font-light text-slate-800 mb-2">{t.thankYou}</h3>
          <p className="text-gray-600 mb-6">{t.success}</p>
          <p className="text-gray-600 mb-6">{t.emailSent}</p>
          <p className="text-sm text-gray-500">
            {t.consentNotice}{' '}
            <Link
              href={`/${lang}/datenschutz`}
              className="text-[#7A4D32] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.privacyPolicy}
            </Link>
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-8 px-4">
        <div className="text-red-600 mb-4">
          <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">Fehler</h3>
        <p className="text-gray-600 mb-4">{formState.error}</p>
        <button
          type="button"
          onClick={() => setFormStatus('idle')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gradient-to-r from-[#7A4D32] to-[#C7B78B] hover:from-[#683C27] hover:to-[#B8A67A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7A4D32]"
        >
          {t.tryAgain}
        </button>
      </div>
    );
  }

  // Determine text direction based on language
  const isRTL = lang === 'ar';

  return (
    <div
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20 transition-transform hover:scale-105 duration-300"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mb-6">
        <h3 className="text-2xl font-light text-[#7A4D32] mb-2">{customTitle || t.vipTitle}</h3>
        <p className="text-base text-[#7A4D32]">{customDescription || t.vipDescription}</p>
      </div>

      <form
        name={formName}
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input type="hidden" name="form-name" value={formName} />
        <input type="hidden" name="bot-field" />
        <div>
          <div className="mb-1">
            <label htmlFor="name" className="text-sm font-medium text-[#7A4D32]">
              Name <span className="text-red-500">*</span>
            </label>
            {lang !== 'de' && <span className="text-sm text-[#7A4D32] ml-1">({t.nameLabel})</span>}
          </div>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ihr Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent"
              required
              autoComplete="name"
            />
          </div>
        </div>

        <div>
          <div className="mb-1">
            <label htmlFor="email" className="text-sm font-medium text-[#7A4D32]">
              E-Mail <span className="text-red-500">*</span>
            </label>
            {lang !== 'de' && <span className="text-sm text-[#7A4D32] ml-1">({t.emailLabel})</span>}
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ihre.email@beispiel.de"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent"
              required
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <div className="mb-1">
            <label htmlFor="comment" className="text-sm font-medium text-[#7A4D32]">
              Nachricht <span className="text-gray-400 font-normal">({t.optional})</span>
            </label>
            {lang !== 'de' && (
              <span className="text-sm text-[#7A4D32] ml-1">({t.commentLabel})</span>
            )}
          </div>
          <textarea
            id="comment"
            name="comment"
            placeholder="Wollten Sie uns etwas mitteilen?"
            value={comment}
            onChange={e => setComment(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent transition-colors"
          />
        </div>

        <div className="pt-2">
          <div className="flex items-start gap-3">
            <div className="flex items-center h-5">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                className="h-4 w-4 text-brand-face focus:ring-brand-face border-gray-300 rounded mt-1"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                required
              />
            </div>
            <label htmlFor="consent" className="ml-2 block text-sm text-[#7A4D32]">
              {lang === 'de'
                ? t.consentText
                : `Ich stimme zu, dass meine Daten zur Kontaktaufnahme gespeichert werden. (${t.consentText})`}
            </label>
          </div>
          <p className="text-xs text-[#7A4D32] mt-1.5">
            {t.consentNotice}{' '}
            <Link
              href={`/${lang}/datenschutz`}
              className="text-[#7A4D32] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.privacyPolicy}
            </Link>
          </p>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-[#7A4D32] to-[#C7B78B] hover:from-[#683C27] hover:to-[#B8A67A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7A4D32] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                {t.submitting}
              </>
            ) : (
              t.submitButton
            )}
          </button>

          {formState.message && (
            <p
              className={`mt-2 text-sm text-center ${formState.status === 'error' ? 'text-red-600' : 'text-green-600'}`}
            >
              {formState.message}
            </p>
          )}

          <p className="text-xs text-[#7A4D32] mt-4 text-center">{t.vipBenefit}</p>
        </div>
      </form>
    </div>
  );
}

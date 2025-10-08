'use client';

import React, { useState, useEffect } from 'react';
import { User, Mail, MessageSquare, Loader2 } from 'lucide-react';
import { Lang } from '@/types/translations';

interface ContactFormProps {
  lang: Lang;
  title?: string;
  id?: string;
}

const FORM_NAME = 'contact-form';

export default function ContactForm({ lang, title, id }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  // Tracking state
  const [trackingParams, setTrackingParams] = useState<{
    sourceButton?: string;
    sourcePath?: string;
  }>({});

  // Initialize tracking parameters on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setTrackingParams({
      sourceButton: urlParams.get('source') || undefined,
      sourcePath: window.location.pathname,
    });
  }, []);

  // Detect tracking information
  const getTrackingInfo = () => {
    const currentPath =
      trackingParams.sourcePath || (typeof window !== 'undefined' ? window.location.pathname : '');
    const urlParams =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams();

    return {
      sourcePath: currentPath,
      sourceButton: trackingParams.sourceButton || urlParams.get('source') || 'direct',
      referrer: typeof window !== 'undefined' ? document.referrer : '',
      timestamp: new Date().toISOString(),
    };
  };

  type FormStatus = 'idle' | 'loading' | 'success' | 'error';
  const [formState, setFormState] = useState<FormStatus>('idle');
  const [formMessage, setFormMessage] = useState('');

  // Field validation errors
  const [fieldErrors, setFieldErrors] = useState<{
    name: string;
    email: string;
    message: string;
    consent: string;
  }>({
    name: '',
    email: '',
    message: '',
    consent: '',
  });

  // Validation function
  const validateForm = () => {
    const errors = {
      name: '',
      email: '',
      message: '',
      consent: '',
    };

    // Name validation
    if (!name.trim()) {
      errors.name = 'Bitte geben Sie Ihren Namen ein.';
    } else if (name.trim().length < 2) {
      errors.name = 'Der Name muss mindestens 2 Zeichen lang sein.';
    }

    // Email validation
    if (!email.trim()) {
      errors.email = 'Bitte geben Sie Ihre E-Mail-Adresse ein.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    }

    // Message validation
    if (!message.trim()) {
      errors.message = 'Bitte geben Sie eine Nachricht ein.';
    } else if (message.trim().length < 10) {
      errors.message = 'Die Nachricht muss mindestens 10 Zeichen lang sein.';
    }

    // Consent validation
    if (!consent) {
      errors.consent = 'Bitte stimmen Sie der Datenschutzerklärung zu.';
    }

    setFieldErrors(errors);
    return Object.values(errors).every(error => error === '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setFieldErrors({
      name: '',
      email: '',
      message: '',
      consent: '',
    });
    setFormState('idle');
    setFormMessage('');

    // Validate form
    if (!validateForm()) {
      // Don't change formState, just show field errors
      return;
    }

    setFormState('loading');

    try {
      const trackingInfo = getTrackingInfo();

      const params = new URLSearchParams();
      params.append('form-name', FORM_NAME);
      params.append('name', name);
      params.append('email', email);
      params.append('phone', phone);
      params.append('message', message);
      params.append('consent', consent ? 'yes' : 'no');
      params.append('sourcePath', trackingInfo.sourcePath);
      params.append('sourceButton', trackingInfo.sourceButton);
      params.append('referrer', trackingInfo.referrer);
      params.append('timestamp', trackingInfo.timestamp);

      // In development, mock the Netlify form submission
      if (process.env.NODE_ENV === 'development') {
        console.log('Contact form submitted (mocked):', params.toString());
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

      // Send notification to GbR team
      fetch('/.netlify/functions/form-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: 'contact',
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          lang: lang,
          sourcePath: trackingInfo.sourcePath,
          sourceButton: trackingInfo.sourceButton,
          referrer: trackingInfo.referrer,
          timestamp: trackingInfo.timestamp,
        }),
      }).catch(error => {
        console.error('Failed to send notification:', error);
      });

      // Success
      setFormState('success');
      setFormMessage(
        'Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet. Wir werden uns in Kürze bei Ihnen melden.'
      );

      // Reset form
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setConsent(false);
    } catch (error) {
      console.error('Form submission error:', error);
      setFormState('idle');
      setFormMessage('Etwas ist schiefgelaufen. Bitte versuchen Sie es später erneut.');
    }
  };

  if (formState === 'success') {
    return (
      <section id={id} className="container-content-y-16 bg-white">
        <div className="max-w-2xl">
          {title && (
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-left">
              {title}
            </h2>
          )}
          <div className="text-center py-8 px-4">
            <div className="text-green-500 text-5xl mb-4">✓</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">Nachricht gesendet</h3>
            <p className="text-gray-600 mb-4">{formMessage}</p>
            <button
              type="button"
              onClick={() => {
                setFormState('idle');
                setFormMessage('');
                // Reset form fields
                setName('');
                setEmail('');
                setPhone('');
                setMessage('');
                setConsent(false);
                setFieldErrors({
                  name: '',
                  email: '',
                  message: '',
                  consent: '',
                });
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
            >
              Neue Nachricht senden
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="container-content-y-16 bg-white">
      <div className="max-w-2xl">
        {title && (
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 text-left">
            {title}
          </h2>
        )}
        <form
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6"
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <input type="hidden" name="bot-field" />
          <input type="hidden" name="sourcePath" value={getTrackingInfo().sourcePath} />
          <input type="hidden" name="sourceButton" value={getTrackingInfo().sourceButton} />
          <input type="hidden" name="referrer" value={getTrackingInfo().referrer} />
          <input type="hidden" name="timestamp" value={getTrackingInfo().timestamp} />

          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Ihr vollständiger Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg focus:ring-2 focus:ring-[#C7B78B] focus:border-transparent ${
                    fieldErrors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {fieldErrors.name && <p className="mt-1 text-sm text-red-600">{fieldErrors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                E-Mail <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ihre.email@beispiel.de"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg focus:ring-2 focus:ring-[#C7B78B] focus:border-transparent ${
                    fieldErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
              </div>
              {fieldErrors.email && (
                <p className="mt-1 text-sm text-red-600">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
              Telefon
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+49 (0) xxx xxx xxx"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C7B78B] focus:border-transparent"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
              Nachricht <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <textarea
                id="message"
                name="message"
                placeholder="z.B. Terminvereinbarung, Beratung zu Behandlungen, Fragen..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={5}
                className={`w-full pl-10 pr-4 py-3 bg-white border rounded-lg focus:ring-2 focus:ring-[#C7B78B] focus:border-transparent ${
                  fieldErrors.message ? 'border-red-500' : 'border-gray-300'
                }`}
              />
            </div>
            {fieldErrors.message && (
              <p className="mt-1 text-sm text-red-600">{fieldErrors.message}</p>
            )}
          </div>

          {/* Consent */}
          <div className="space-y-2">
            <div className="flex items-start space-x-3">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                className={`h-4 w-4 text-[#C7B78B] focus:ring-[#C7B78B] border-gray-300 rounded mt-1 ${
                  fieldErrors.consent ? 'border-red-500' : ''
                }`}
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
              />
              <label htmlFor="consent" className="text-sm text-gray-700 leading-relaxed">
                Ich stimme der Verarbeitung meiner Daten gemäß der{' '}
                <a
                  href={`/${lang}/datenschutz`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C7B78B] hover:underline"
                >
                  Datenschutzerklärung
                </a>{' '}
                zu. <span className="text-red-500">*</span>
              </label>
            </div>
            {fieldErrors.consent && <p className="text-sm text-red-600">{fieldErrors.consent}</p>}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={formState === 'loading'}
              className={`inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors`}
            >
              {formState === 'loading' ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                  Wird gesendet...
                </>
              ) : (
                'Nachricht senden'
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

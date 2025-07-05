'use client';

import React, { useState } from 'react';
import { User, Mail } from 'lucide-react';
import Link from 'next/link';
import { previewTranslations } from '@/translations/preview';

const FORM_NAME = 'vip-subscribe';

interface VipSubscribeFormProps {
  lang: string;
}

export default function VipSubscribeForm({ lang }: VipSubscribeFormProps) {
  // Get translations based on language
  const t = previewTranslations[lang as keyof typeof previewTranslations] || previewTranslations.de;
  const formName = FORM_NAME;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(false);
  type FormStatus = 'idle' | 'loading' | 'submitting' | 'success' | 'error';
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

  // Helper to update form state
  const setFormStatus = (status: FormStatus, message: string = '', error?: string) => {
    setFormState(prev => ({
      ...prev,
      status,
      message,
      error: error !== undefined ? error : prev.error
    }));
  };

  // Helper to check if form is submitting
  const isSubmitting = formState.status === 'loading';

  // Helper to check if form is in error state
  const isError = formState.status === 'error';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting', 'Wird gesendet...', 'Sending...');

    try {
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      
      // Check honeypot field
      if (formData.get('bot-field')) {
        console.log('Bot detected via honeypot');
        // Don't indicate an error to the user to avoid giving feedback to bots
        setFormStatus('success', 'Vielen Dank für Ihre Anmeldung!');
        form.reset();
        return;
      }

      // Basic validation
      if (!formData.get('name')?.toString().trim() || !formData.get('email')?.toString().trim() || !consent) {
        const errorMessage = lang === 'en' 
          ? 'Please fill in all required fields.' 
          : 'Bitte füllen Sie alle Pflichtfelder aus.';
        setFormStatus('error', errorMessage);
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const email = formData.get('email')?.toString().trim() || '';
      if (!emailRegex.test(email)) {
        const errorMessage = lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
        setFormStatus('error', errorMessage);
        return;
      }

      const data = {
        name: formData.get('name')?.toString().trim() || '',
        email: email,
        message: formData.get('comment')?.toString().trim() || '',
        'form-name': 'vip-subscribe',
        'bot-field': formData.get('bot-field')?.toString() || '',
        lang: lang || 'de',
      };

      // Submit to Netlify form for storage
      const netlifyFormData = new URLSearchParams();
      Object.entries(data).forEach(([key, value]) => {
        netlifyFormData.append(key, value);
      });
      
      const netlifyResponse = await fetch('/', {
        method: 'POST',
        body: netlifyFormData,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      if (!netlifyResponse.ok) {
        throw new Error('Failed to save form submission');
      }

      // Send confirmation email via our function
      const emailResponse = await fetch('/.netlify/functions/send-confirmation-email', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!emailResponse.ok) {
        const errorData = await emailResponse.json().catch(() => ({}));
        console.error('Email error:', errorData);
        throw new Error(errorData.message || 'Failed to send confirmation email');
      }

      // Show success message
      const successMessage = {
        de: 'Vielen Dank für Ihre Anmeldung! Eine Bestätigungs-E-Mail wurde an Sie gesendet.',
        en: 'Thank you for subscribing! A confirmation email has been sent to you.',
        ar: 'شكراً لتسجيلك! تم إرسال بريد تأكيد إلى بريدك الإلكتروني.'
      };
      
      const successMessageText = successMessage[lang as keyof typeof successMessage] || successMessage.de;
      setFormStatus('success', successMessageText);
      
      // Reset form
      form.reset();
      setConsent(false);
      
    } catch (error) {
      console.error('Form submission error:', error);
      const errorMessages = {
        de: 'Entschuldigung, ein Fehler ist aufgetreten. Bitte versuchen Sie es später noch einmal.',
        en: 'Sorry, an error occurred. Please try again later.',
        ar: 'عذراً، حدث خطأ. يرجى المحاولة مرة أخرى لاحقاً.'
      };
      
      const errorMessage = errorMessages[lang as keyof typeof errorMessages] || errorMessages.de;
      setFormStatus('error', errorMessage);
    }
  };

  if (formState.status === 'success') {
    return (
      <div className="p-4 bg-green-50 text-green-800 rounded-lg">
        <p className="font-medium">{t.thankYou}</p>
        <p className="text-sm">{t.success}</p>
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
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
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
        <h3 className="text-2xl font-light text-slate-800 mb-2">{t.vipTitle}</h3>
        <p className="text-sm text-slate-600">{t.vipDescription}</p>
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
            <label htmlFor="name" className="text-sm font-medium text-slate-700">
              Name <span className="text-red-500">*</span>
            </label>
            {lang !== 'de' && <span className="text-sm text-slate-500 ml-1">({t.nameLabel})</span>}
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
            <label htmlFor="email" className="text-sm font-medium text-slate-700">
              E-Mail <span className="text-red-500">*</span>
            </label>
            {lang !== 'de' && <span className="text-sm text-slate-500 ml-1">({t.emailLabel})</span>}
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
            <label htmlFor="comment" className="text-sm font-medium text-slate-700">
              Nachricht <span className="text-gray-400 font-normal">({t.optional})</span>
            </label>
            {lang !== 'de' && (
              <span className="text-sm text-slate-500 ml-1">({t.commentLabel})</span>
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
            <label htmlFor="consent" className="ml-2 block text-sm text-slate-600">
              {lang === 'de'
                ? t.consentText
                : `Ich stimme zu, dass meine Daten zur Kontaktaufnahme gespeichert werden. (${t.consentText})`}
            </label>
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            {t.consentNotice}{' '}
            <Link
              href={`/${lang}/datenschutz`}
              className="text-brand-face hover:underline"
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
            className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-face hover:bg-brand-face-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-face ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? t.submitting : t.submitButton}
          </button>

          {formState.message && (
            <p
              className={`mt-2 text-sm text-center ${formState.status === 'error' ? 'text-red-600' : 'text-green-600'}`}
            >
              {formState.message}
            </p>
          )}

<<<<<<< Updated upstream
          <p className="text-xs text-slate-500 mt-4 text-center">{t.vipBenefit}</p>
=======
          <p className="text-xs text-slate-500 mt-4 text-center">
            {t.vipBenefit}{' '}
          </p>
>>>>>>> Stashed changes
        </div>
      </form>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import { User, Mail } from 'lucide-react';
import Link from 'next/link';

const FORM_NAME = 'vip-subscribe';

export default function VipSubscribeForm() {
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

  // Store submission date for the form subject
  const [submissionDate] = useState(new Date().toISOString());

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!consent) {
      setFormStatus(
        'error',
        'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.',
        'Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.'
      );
      return;
    }

    setFormStatus('loading', '');

    try {
      // Create form data with all fields
      const params = new URLSearchParams();
      params.append('form-name', formName);
      params.append('name', name);
      params.append('email', email);
      if (comment) params.append('comment', comment);
      params.append('consent', consent ? 'on' : 'off');
      params.append(
        '_subject',
        `New VIP Subscription - ${new Date(submissionDate).toLocaleDateString()}`
      );

      // In development, mock the submission
      if (process.env.NODE_ENV === 'development') {
        console.log('Form submitted (mocked):', params.toString());
        await new Promise(resolve => setTimeout(resolve, 1000));
        setFormStatus('success', 'Vielen Dank für Ihre Anmeldung!');
        return;
      }

      // Submit to root path - Netlify will handle the form submission
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });

      if (response.ok) {
        setFormStatus('success', 'Vielen Dank für Ihre Anmeldung!');
        // Reset form
        setName('');
        setEmail('');
        setComment('');
        setConsent(false);
      } else {
        throw new Error('Form submission failed');
      }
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
    return (
      <div className="p-4 bg-green-50 text-green-800 rounded-lg">
        <p className="font-medium">Erfolg!</p>
        <p className="text-sm">
          Vielen Dank für Ihre Anmeldung! Sie erhalten in Kürze eine Bestätigungs-E-Mail.
        </p>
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
          Versuchen Sie es erneut
        </button>
      </div>
    );
  }

  return (
    <div
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20 transition-transform hover:scale-105 duration-300"
      dir="ltr"
    >
      <div className="mb-6">
        <h3 className="text-2xl font-light text-slate-800 mb-2">VIP-Anmeldung</h3>
        <p className="text-sm text-slate-600">
          Melden Sie sich an, um exklusive Inhalte zu erhalten.
        </p>
      </div>

      <form
        name={formName}
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        {/* Required hidden fields */}
        <input type="hidden" name="form-name" value={formName} />

        {/* Netlify form bot protection */}
        <div className="hidden">
          <label>
            Don&apos;t fill this out if you&apos;re human: <input name="bot-field" />
          </label>
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ihr vollständiger Name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent"
              required
              autoComplete="name"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
            E-Mail-Adresse <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ihre@email.de"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent"
              required
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-slate-700 mb-1">
            Nachricht
            <span className="text-slate-400 text-xs">(optional)</span>
          </label>
          <textarea
            id="comment"
            name="comment"
            placeholder="Ihre Nachricht an uns..."
            value={comment}
            onChange={e => setComment(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent transition-colors"
          />
        </div>

        <div className="pt-2">
          <div className="flex items-start gap-3">
            <div className="flex items-start mt-0.5">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className="h-4 w-4 mt-1 rounded border-slate-300 text-brand-face focus:ring-brand-face"
                required
              />
            </div>
            <div>
              <label htmlFor="consent" className="block text-sm text-slate-600 leading-snug">
                Ich stimme der Verarbeitung meiner Daten gemäß der Datenschutzerklärung zu.
              </label>
              <p className="text-xs text-slate-500 mt-1.5">
                Bitte lesen Sie unsere Datenschutzerklärung, bevor Sie fortfahren.{' '}
                <Link
                  href="/privacy"
                  className="text-brand-face hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Datenschutzerklärung
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Subject field - must be last in the form */}
        <input
          type="hidden"
          name="_subject"
          value={`New VIP Subscription - ${new Date(submissionDate).toLocaleDateString()}`}
        />

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-brand-face hover:bg-opacity-90 text-brand-best rounded-xl font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Bitte warten...' : 'Jetzt anmelden'}
          </button>

          {formState.message && (
            <p
              className={`mt-2 text-sm text-center ${formState.status === 'error' ? 'text-red-600' : 'text-green-600'}`}
            >
              {formState.message}
            </p>
          )}

          <p className="text-xs text-slate-400 mt-4 text-center">
            Exklusive Inhalte und Angebote erwarten Sie!
          </p>
        </div>
      </form>
    </div>
  );
}

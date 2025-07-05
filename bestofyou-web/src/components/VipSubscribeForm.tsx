'use client';

import React, { useState } from 'react';
const BRANCH = process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF || process.env.BRANCH || 'local';
const createFormName = (branch: string, lang: string) =>
  `vip-${branch}-${lang}`.toLowerCase().replace(/[^a-z0-9-]/g, '-');
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import { User, Mail, Check } from 'lucide-react';
import Link from 'next/link';

interface VipSubscribeFormProps {
  lang: Lang;
}

export default function VipSubscribeForm({ lang }: VipSubscribeFormProps) {
  const t = previewTranslations[lang] || previewTranslations.en;
  const formName = createFormName(BRANCH, lang);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!consent) {
      setMessage(t.consentRequired);
      setStatus('error');
      return;
    }

    setStatus('loading');
    setMessage('');
    setError(null);

    // Mock submission for local development
    if (process.env.NODE_ENV === 'development') {
      console.log('Form submitted (mocked):', { name, email, consent });
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');

      /*
      // test error locally
      setStatus('error');
      setError('Form submission failed');
      */
      return;
    }

    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      // Convert FormData to a plain object with string values
      const formDataObj: { [key: string]: string } = {};
      formData.forEach((value, key) => {
        formDataObj[key] = value.toString();
      });

      // For Netlify forms
      formDataObj['form-name'] = formName;

      // Submit to the current page (Netlify will handle the form submission)
      const response = await fetch('', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formDataObj).toString(),
      });

      if (response.ok) {
        setStatus('success');
        setMessage(t.success);
      } else {
        const errorData = await response.text();
        console.error('Form submission failed:', response.status, errorData);
        throw new Error(t.error);
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
      setError(err instanceof Error ? err.message : t.error);
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-8 px-4">
        <div className="text-green-600 mb-4">
          <Check className="w-12 h-12 mx-auto" />
        </div>
        <h3 className="text-xl font-medium text-gray-900 mb-2">{t.thankYou}</h3>
        <p className="text-gray-600">{message || t.success}</p>
      </div>
    );
  }

  if (status === 'error' && error) {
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
        <h3 className="text-xl font-medium text-gray-900 mb-2">{t.error || 'Error'}</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={() => setStatus('idle')}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {t.tryAgain || 'Try Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20 transition-transform hover:scale-105 duration-300">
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
        // No action needed - will submit to current URL
      >
        {/* Existing hidden fields */}
        <input type="hidden" name="form-name" value={formName} />
        <input type="hidden" name="language" value={lang} />

        <p className="hidden">
          <label>
            Don’t fill this out if you’re human: <input name="bot-field" />
          </label>
        </p>

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            {t.nameLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="name"
              name="name"
              type="text"
              placeholder={t.namePlaceholder}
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
            {t.emailLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-face focus:border-transparent"
              required
              autoComplete="email"
            />
          </div>
        </div>

        <div className="pt-2">
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-brand-face focus:ring-brand-face"
                required
              />
            </div>
            <div className="ml-3 text-sm">
              <label htmlFor="consent" className="font-medium text-slate-700">
                {t.consentText}
              </label>
              <p className="text-xs text-slate-500 mt-1">
                {t.consentNotice}{' '}
                <Link
                  href="/privacy"
                  className="text-brand-face hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.privacyPolicy}
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full h-12 bg-brand-face hover:bg-opacity-90 text-brand-best rounded-xl font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? t.submitting : t.submitButton}
          </button>

          {message && (
            <p
              className={`mt-2 text-sm text-center ${status === 'error' ? 'text-red-600' : 'text-green-600'}`}
            >
              {message}
            </p>
          )}

          <p className="text-xs text-slate-400 mt-4 text-center">{t.vipBenefit}</p>
        </div>
      </form>
    </div>
  );
}

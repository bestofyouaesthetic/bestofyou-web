'use client';

import { useState } from 'react';
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import { User, Mail } from 'lucide-react';

interface EmailSubscribeFormProps {
  lang: Lang;
}

export default function EmailSubscribeForm({ lang }: EmailSubscribeFormProps) {
  const t = previewTranslations[lang] || previewTranslations.en;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/.netlify/functions/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          lang,
          // No need to send branch, it's handled by Netlify's environment variables
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage(t.success);
      } else {
        throw new Error(data.error || 'Subscription failed');
      }
    } catch (error) {
      setStatus('error');
      setMessage(t.error);
      console.error('Subscription error:', error);
    }
  };

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="text-green-600 mb-4">
          <svg
            className="w-12 h-12 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-lg font-medium text-gray-900">{t.success}</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-xl border border-white/20 transition-transform hover:scale-105 duration-300">
      <h3 className="text-2xl font-light text-slate-800 mb-6">{t.vipTitle}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder={t.namePlaceholder}
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            className="w-full pl-12 h-12 border border-slate-200 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 rounded-xl px-4"
            required
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="email"
            placeholder={t.emailPlaceholder}
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            className="w-full pl-12 h-12 border border-slate-200 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 rounded-xl px-4"
            required
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full h-12 bg-brand-face hover:bg-opacity-90 text-brand-best rounded-xl font-medium text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? t.submitting : t.submitButton}
        </button>
        {message && (
          <p className={`text-sm mt-2 ${status === 'error' ? 'text-red-600' : 'text-green-600'}`}>
            {message}
          </p>
        )}
      </form>
      <p className="text-xs text-slate-400 mt-4 text-center">{t.vipBenefit}</p>
    </div>
  );
}

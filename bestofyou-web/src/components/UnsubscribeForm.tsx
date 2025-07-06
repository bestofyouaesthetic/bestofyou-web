'use client';

import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface UnsubscribeFormProps {
  lang: string;
}

export default function UnsubscribeForm({ lang }: UnsubscribeFormProps) {
  const searchParams = useSearchParams();
  const emailFromParams = searchParams.get('email') || '';

  const [email] = useState(emailFromParams);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    emailFromParams ? 'submitting' : 'idle'
  );
  const [error, setError] = useState('');

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email) return;

      setStatus('submitting');
      setError('');

      try {
        // Convert form data to URL-encoded format
        const formData = new URLSearchParams();
        formData.append('email', email);
        formData.append('form-name', 'unsubscribe');

        const response = await fetch(`/${lang}/unsubscribe`, {
          method: 'POST',
          body: formData.toString(),
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        // If we get here, the form submission was successful
        setStatus('success');
      } catch (err) {
        console.error('Error unsubscribing:', err);
        setError('An error occurred while unsubscribing.');
        setStatus('error');
      }
    },
    [email, lang]
  );

  // Auto-submit the form when the component mounts with an email
  useEffect(() => {
    if (email && status === 'submitting') {
      handleSubmit({ preventDefault: () => {} } as React.FormEvent);
    }
  }, [email, status, handleSubmit]);

  // Success state
  if (status === 'success') {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full mx-4">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h1 className="text-2xl font-bold mb-4">
          {lang === 'de'
            ? 'Erfolgreich abgemeldet'
            : lang === 'ar'
              ? 'تم إلغاء الاشتراك بنجاح'
              : 'Successfully Unsubscribed'}
        </h1>
        <p className="text-gray-600 mb-6">
          {lang === 'de'
            ? `Ihre Anmeldung zur VIP-Liste wurde erfolgreich storniert.`
            : lang === 'ar'
              ? 'تم إلغاء تسجيلك في قائمة VIP بنجاح.'
              : 'Your VIP list enrollment has been successfully canceled.'}
        </p>
        <p className="text-sm text-gray-500 mb-6">
          {lang === 'de'
            ? `E-Mail: ${email}`
            : lang === 'ar'
              ? `البريد الإلكتروني: ${email}`
              : `Email: ${email}`}
        </p>
        <Link
          href={`/${lang}`}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors inline-block"
        >
          {lang === 'de'
            ? 'Zurück zur Startseite'
            : lang === 'ar'
              ? 'العودة إلى الصفحة الرئيسية'
              : 'Back to Home'}
        </Link>
      </div>
    );
  }

  // Error state
  if (status === 'error') {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full mx-4">
        <div className="text-red-500 text-5xl mb-4">✗</div>
        <h1 className="text-2xl font-bold mb-2">
          {lang === 'de' ? 'Fehler' : lang === 'ar' ? 'خطأ' : 'Error'}
        </h1>
        <p className="text-gray-600 mb-6">
          {error ||
            (lang === 'de'
              ? 'Ein Fehler ist aufgetreten.'
              : lang === 'ar'
                ? 'حدث خطأ'
                : 'An error occurred.')}
        </p>
        <button
          onClick={handleSubmit}
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
        >
          {lang === 'de' ? 'Erneut versuchen' : lang === 'ar' ? 'حاول مرة أخرى' : 'Try Again'}
        </button>
      </div>
    );
  }

  // Loading state
  return (
    <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full mx-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
      <p className="text-gray-600">
        {lang === 'de'
          ? 'Ihre Anfrage wird bearbeitet...'
          : lang === 'ar'
            ? 'جاري معالجة طلبك...'
            : 'Processing your request...'}
      </p>
    </div>
  );
}

'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Link from 'next/link';

// Inner component that uses useSearchParams
function UnsubscribeContent() {
  const searchParams = useSearchParams();
  const params = useParams();
  const lang = (params?.lang as string) || 'de';
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    // Get email from URL parameter
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(decodeURIComponent(emailParam));
    }
  }, [searchParams]);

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
        // Don't reset the email so we can show the success message with it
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
    if (email && status === 'idle') {
      handleSubmit({ preventDefault: () => {} } as React.FormEvent);
    }
  }, [email, status, handleSubmit]);

  // Simple UI states
  if (status === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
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
              ? `Sie wurden erfolgreich von unserem Newsletter abgemeldet.`
              : lang === 'ar'
                ? 'تم إلغاء اشتراكك من نشرتنا البريدية بنجاح.'
                : 'You have been successfully unsubscribed from our newsletter.'}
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
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="text-red-500 text-5xl mb-4">✗</div>
          <h1 className="text-2xl font-bold mb-2">Error</h1>
          <p className="text-gray-600 mb-6">
            {error || 'An error occurred while processing your request.'}
          </p>
          <button
            onClick={handleSubmit}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Processing your request...</p>
      </div>
    </div>
  );
}

export default function UnsubscribePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      }
    >
      <UnsubscribeContent />
    </Suspense>
  );
}

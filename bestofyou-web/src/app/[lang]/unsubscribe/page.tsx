'use client';

import { Suspense, useEffect, useState } from 'react';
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');
    setError('');

    try {
      // Create a hidden form and submit it to Netlify
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = `/${lang}/unsubscribe`;
      form.style.display = 'none';

      // Add form fields
      const emailInput = document.createElement('input');
      emailInput.type = 'hidden';
      emailInput.name = 'email';
      emailInput.value = email;
      form.appendChild(emailInput);

      // Add Netlify form name
      const formNameInput = document.createElement('input');
      formNameInput.type = 'hidden';
      formNameInput.name = 'form-name';
      formNameInput.value = 'unsubscribe';
      form.appendChild(formNameInput);

      // Add to DOM and submit
      document.body.appendChild(form);
      form.submit();

      // If we get here, the form submission was successful
      setStatus('success');

      // Clean up
      setTimeout(() => document.body.removeChild(form), 100);
    } catch (err) {
      console.error('Error submitting form:', err);
      setStatus('error');
      setError('An error occurred. Please try again later.');
    }
  };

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
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          {lang === 'de' ? (
            <>
              <h1 className="text-2xl font-bold mb-2">Erfolgreich abgemeldet</h1>
              <p className="text-gray-600 mb-6">
                Sie wurden erfolgreich von unserem Newsletter abgemeldet.
              </p>
              <p className="text-sm text-gray-500 mb-4">E-Mail: {email}</p>
              <Link href="/de/" className="text-blue-500 hover:text-blue-700">
                &larr; Zurück zur Webseite
              </Link>
            </>
          ) : lang === 'ar' ? (
            <>
              <h1 className="text-2xl font-bold mb-2">تم إلغاء الاشتراك بنجاح</h1>
              <p className="text-gray-600 mb-6">لقد تم إلغاء الاشتراك بنجاح من قائمتنا البريدية.</p>
              <p className="text-sm text-gray-500 mb-4">البريد الإلكتروني: {email}</p>
              <Link href="/ar/" className="text-blue-500 hover:text-blue-700">
                &larr; العودة إلى الموقع
              </Link>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold mb-2">Successfully Unsubscribed</h1>
              <p className="text-gray-600 mb-6">
                You have been unsubscribed from our mailing list.
              </p>
              <p className="text-sm text-gray-500 mb-4">Email: {email}</p>
              <Link href="/en/" className="text-blue-500 hover:text-blue-700">
                &larr; Back to our site
              </Link>
            </>
          )}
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

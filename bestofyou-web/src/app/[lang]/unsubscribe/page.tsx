import { Suspense } from 'react';
import UnsubscribeForm from '@/components/UnsubscribeForm';
import { getAvailableLanguages } from '@/types/translations';

export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function UnsubscribePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="container mx-auto px-5 py-8 max-w-4xl flex flex-col items-center justify-center">
        <Suspense fallback={<div>Loading...</div>}>
          <UnsubscribeForm lang={lang} />
        </Suspense>
      </div>
    </div>
  );
}

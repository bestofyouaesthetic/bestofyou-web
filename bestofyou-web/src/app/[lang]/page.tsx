import { getAvailableLanguages, isLang } from '@/types/translations';
import { PreviewContent } from '@/components/PreviewContent';
import { notFound } from 'next/navigation';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  // Await the params before using them
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    notFound();
  }

  return <PreviewContent lang={lang} />;
}

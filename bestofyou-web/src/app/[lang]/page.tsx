import { getAvailableLanguages } from '@/types/translations';
import { PreviewContent } from '@/components/PreviewContent';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <PreviewContent lang={lang} />;
}

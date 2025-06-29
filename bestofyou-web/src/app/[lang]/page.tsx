import { getAvailableLanguages } from '@/types/translations';
import { PreviewContent } from '@/components/PreviewContent';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default function PreviewPage({ params }: { params: { lang: string } }) {
  return <PreviewContent lang={params.lang} />;
}

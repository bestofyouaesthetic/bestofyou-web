import { Lang } from '@/types/translations';
import { PreviewStaticContent } from './PreviewStaticContent';

interface PreviewContentProps {
  lang: Lang;
}

export function PreviewContent({ lang: initialLang }: PreviewContentProps) {
  // Use the lang from props if available, otherwise fall back to 'de'
  const lang = initialLang || 'de';

  return <PreviewStaticContent lang={lang} />;
}

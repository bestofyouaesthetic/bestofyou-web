import { Lang } from '@/types/translations';
import { PreviewStaticContent } from './PreviewStaticContent';
import { CountdownTimer } from './CountdownTimer';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';

interface PreviewContentProps {
  lang: Lang;
}

export function PreviewContent({ lang: initialLang }: PreviewContentProps) {
  // Use the lang from props if available, otherwise fall back to 'de'
  const lang = initialLang || 'de';

  return (
    <PreviewStaticContent lang={lang}>
      <div className="fixed top-4 right-4 z-50">
        <PreviewLanguageSwitcher currentLang={lang} />
      </div>
      <CountdownTimer lang={lang} />
    </PreviewStaticContent>
  );
}

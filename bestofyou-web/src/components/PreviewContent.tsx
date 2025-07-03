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
    <>
      <PreviewLanguageSwitcher currentLang={lang} />
      <PreviewStaticContent lang={lang}>
        <CountdownTimer lang={lang} />
      </PreviewStaticContent>
    </>
  );
}

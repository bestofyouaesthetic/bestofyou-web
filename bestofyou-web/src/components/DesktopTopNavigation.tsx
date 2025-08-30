import React from 'react';
import { Lang } from '@/types/translations';
import PricesCTA from './PricesCTA';
import BookAppointmentCTA from './BookAppointmentCTA';

interface DesktopTopNavigationProps {
  lang: Lang;
  showCountdown?: boolean;
}

export default function DesktopTopNavigation({
  lang,
  showCountdown = false,
}: DesktopTopNavigationProps) {
  return (
    <div className="hidden lg:flex items-center space-x-8">
      <PricesCTA lang={lang} showCountdown={showCountdown} />
      <a
        href={`/${lang}/impressum`}
        className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
        style={{ fontFamily: '"Nunito Sans", sans-serif' }}
      >
        Kontakt
      </a>
      <BookAppointmentCTA lang={lang} showCountdown={showCountdown} />
    </div>
  );
}

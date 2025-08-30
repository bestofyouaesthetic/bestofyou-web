import React from 'react';
import { Lang } from '@/types/translations';
import NavItem from './NavItem';
import BookAppointmentButton from './BookAppointmentButton';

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
      <NavItem
        href={`/${lang}/preise`}
        isFeatureLive={!showCountdown}
        disabledTitle="Preise"
        disabledMessage="Unsere Preise werden ab September bekanntgegeben."
      >
        Preise
      </NavItem>

      <NavItem href={`/${lang}/impressum`}>Kontakt</NavItem>

      <BookAppointmentButton lang={lang} showCountdown={showCountdown} />
    </div>
  );
}

import React from 'react';
import { Lang } from '@/types/translations';
import NavItem from './NavItem';
import BookAppointmentButton from './BookAppointmentButton';

interface DesktopTopNavigationProps {
  lang: Lang;
}

export default function DesktopTopNavigation({ lang }: DesktopTopNavigationProps) {
  return (
    <div className="hidden lg:flex items-center space-x-8">
      <NavItem href={`/${lang}/preise`} featureId="prices">
        Preise
      </NavItem>

      <NavItem href={`/${lang}/impressum`} featureId="contact">
        Kontakt
      </NavItem>

      <BookAppointmentButton lang={lang} />
    </div>
  );
}

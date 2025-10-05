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
      <NavItem href={`/${lang}/preise`}>Preise</NavItem>

      <NavItem href={`/${lang}/termin-buchen`}>Termin buchen</NavItem>

      <NavItem href={`/${lang}/kontakt?source=navigation`}>Kontakt</NavItem>

      <BookAppointmentButton lang={lang} />
    </div>
  );
}

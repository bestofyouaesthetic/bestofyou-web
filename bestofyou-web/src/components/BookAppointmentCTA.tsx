import React from 'react';
import { Lang } from '@/types/translations';
import BookAppointmentButton from './BookAppointmentButton';

interface BookAppointmentCTAProps {
  lang: Lang;
  showCountdown?: boolean;
  className?: string;
}

export default function BookAppointmentCTA({
  lang,
  showCountdown = false,
  className = '',
}: BookAppointmentCTAProps) {
  return <BookAppointmentButton lang={lang} showCountdown={showCountdown} className={className} />;
}

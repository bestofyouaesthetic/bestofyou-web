import React from 'react';
import { DaysCountdown } from './DaysCountdown';

interface ContactBarProps {
  lang?: string;
}

export default function ContactBar({ lang = 'de' }: ContactBarProps) {
  return (
    <div className="bg-[#c7a97c] py-1">
      <DaysCountdown lang={lang} />
    </div>
  );
}

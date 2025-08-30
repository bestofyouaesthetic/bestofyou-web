import React from 'react';
import { Lang } from '@/types/translations';
import TerminBuchenButton from './TerminBuchenButton';

interface TerminBuchenCTAProps {
  lang: Lang;
  showCountdown?: boolean;
  className?: string;
}

export default function TerminBuchenCTA({
  lang,
  showCountdown = false,
  className = '',
}: TerminBuchenCTAProps) {
  return <TerminBuchenButton lang={lang} showCountdown={showCountdown} className={className} />;
}

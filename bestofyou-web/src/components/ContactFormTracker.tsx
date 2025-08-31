'use client';

import React, { useEffect, useState } from 'react';
import { Lang } from '@/types/translations';
import ContactForm from './ContactForm';

interface ContactFormTrackerProps {
  lang: Lang;
}

export default function ContactFormTracker({ lang }: ContactFormTrackerProps) {
  const [trackingParams, setTrackingParams] = useState<{
    sourceButton?: string;
    sourcePath?: string;
  }>({});

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    setTrackingParams({
      sourceButton: urlParams.get('source') || undefined,
      sourcePath: window.location.pathname,
    });
  }, []);

  return <ContactForm lang={lang} {...trackingParams} />;
}

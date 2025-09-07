'use client';

import React, { useState, useEffect } from 'react';

interface ClientImageWithFallbackProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function ClientImageWithFallback({
  src,
  fallbackSrc,
  alt,
  className,
  style,
}: ClientImageWithFallbackProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Reset error state when src changes
    setHasError(false);
    setCurrentSrc(src);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && !hasError) {
      setHasError(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <img src={currentSrc} alt={alt} className={className} style={style} onError={handleError} />
  );
}

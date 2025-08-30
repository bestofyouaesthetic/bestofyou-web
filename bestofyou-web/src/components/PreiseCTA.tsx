import React from 'react';
import { Lang } from '@/types/translations';
import SimpleModal from './SimpleModal';

interface PreiseCTAProps {
  lang: Lang;
  showCountdown?: boolean;
  className?: string;
}

export default function PreiseCTA({ lang, showCountdown = false, className = '' }: PreiseCTAProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const commonStyles = `text-gray-700 hover:text-[#C7B78B] font-light transition-colors ${className}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    if (showCountdown) {
      setIsModalOpen(true);
    }
  };

  const Element = showCountdown ? 'button' : 'a';
  const elementProps = showCountdown 
    ? { onClick: handleClick, className: commonStyles, style: fontStyle }
    : { href: `/${lang}/preise`, className: commonStyles, style: fontStyle };

  return (
    <>
      <Element {...elementProps}>
        Preise
      </Element>

      {showCountdown && (
        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Preise"
          message="Unsere Preise werden ab September bekanntgegeben."
        />
      )}
    </>
  );
}

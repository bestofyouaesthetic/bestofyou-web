import React from 'react';
import { Lang } from '@/types/translations';
import SimpleModal from './SimpleModal';

interface TerminBuchenCTAProps {
  lang: Lang;
  showCountdown?: boolean;
  className?: string;
}

export default function TerminBuchenCTA({ lang, showCountdown = false, className = '' }: TerminBuchenCTAProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const commonStyles = `bg-[#c7a97c] text-white px-6 py-3 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors font-medium ${className}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    if (showCountdown) {
      setIsModalOpen(true);
    }
  };

  const Element = showCountdown ? 'button' : 'a';
  const elementProps = showCountdown 
    ? { onClick: handleClick, className: commonStyles, style: fontStyle }
    : { href: `/${lang}/fruehbucher`, className: commonStyles, style: fontStyle };

  return (
    <>
      <Element {...elementProps}>
        TERMIN BUCHEN
      </Element>

      {showCountdown && (
        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Termin buchen"
          message="Terminbuchungen werden ab September möglich sein."
        />
      )}
    </>
  );
}

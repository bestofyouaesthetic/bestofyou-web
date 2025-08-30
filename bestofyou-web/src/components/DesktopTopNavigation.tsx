import React from 'react';
import { Lang } from '@/types/translations';
import CTAButton from './CTAButton';
import SimpleModal from './SimpleModal';

interface DesktopTopNavigationProps {
  lang: Lang;
  showCountdown?: boolean;
}

export default function DesktopTopNavigation({ lang, showCountdown = false }: DesktopTopNavigationProps) {
  const [modalConfig, setModalConfig] = React.useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: ''
  });

  const openModal = (title: string, message: string) => {
    setModalConfig({
      isOpen: true,
      title,
      message
    });
  };

  const closeModal = () => {
    setModalConfig({
      isOpen: false,
      title: '',
      message: ''
    });
  };

  if (showCountdown) {
    // Countdown Mode - Clickable with modals
    return (
      <>
        <div className="hidden lg:flex items-center space-x-8">
          <button
            onClick={() => openModal('Preise', 'Unsere Preise werden ab September bekanntgegeben.')}
            className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors cursor-pointer"
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
          >
            Preise
          </button>
          <a
            href={`/${lang}/impressum`}
            className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
          >
            Kontakt
          </a>
          <button
            onClick={() => openModal('Termin buchen', 'Termine können ab September gebucht werden.')}
            className="inline-block px-6 py-3 rounded-lg font-light transition-colors tracking-[0.1em] text-sm bg-[#c7a97c] text-white hover:bg-[#E8DCC0] hover:text-[#7A4D32] font-medium uppercase tracking-wide flex items-center cursor-pointer"
          >
            TERMIN BUCHEN
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
              <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0,2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
              <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
            </svg>
          </button>
        </div>

        {/* Modal */}
        <SimpleModal
          isOpen={modalConfig.isOpen}
          onClose={closeModal}
          title={modalConfig.title}
          message={modalConfig.message}
        />
      </>
    );
  }

  // Live Mode - Normal Navigation
  return (
    <div className="hidden lg:flex items-center space-x-8">
      <a
        href={`/${lang}/preise`}
        className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
        style={{ fontFamily: '"Nunito Sans", sans-serif' }}
      >
        Preise
      </a>
      <a
        href={`/${lang}/kontakt`}
        className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
        style={{ fontFamily: '"Nunito Sans", sans-serif' }}
      >
        Kontakt
      </a>
      <CTAButton
        href={`/${lang}/termin-buchen`}
        variant="secondary"
        className="flex items-center"
      >
        TERMIN BUCHEN
        <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
          <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
          <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
        </svg>
      </CTAButton>
    </div>
  );
}

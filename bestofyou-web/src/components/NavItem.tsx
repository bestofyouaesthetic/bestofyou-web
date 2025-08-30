import React from 'react';
import SimpleModal from './SimpleModal';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  showCountdown?: boolean;
  modalTitle?: string;
  modalMessage?: string;
  className?: string;
}

export default function NavItem({
  href,
  children,
  showCountdown = false,
  modalTitle,
  modalMessage,
  className = '',
}: NavItemProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const commonStyles = `text-gray-700 hover:text-[#C7B78B] font-light transition-colors ${className}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    if (showCountdown && modalTitle && modalMessage) {
      setIsModalOpen(true);
    }
  };

  // If countdown mode with modal, render as button
  if (showCountdown && modalTitle && modalMessage) {
    return (
      <>
        <button onClick={handleClick} className={commonStyles} style={fontStyle}>
          {children}
        </button>

        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={modalTitle}
          message={modalMessage}
        />
      </>
    );
  }

  // Otherwise render as normal link
  return (
    <a href={href} className={commonStyles} style={fontStyle}>
      {children}
    </a>
  );
}

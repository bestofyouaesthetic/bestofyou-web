import React, { useState } from 'react';
import SimpleModal from './SimpleModal';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  showModal?: boolean;
}

export default function NavItem({
  href,
  children,
  className = '',
  showModal = false,
}: NavItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const commonStyles = `text-gray-700 hover:text-[#C7B78B] transition-colors font-light ${className}`;
  const fontStyle = { fontFamily: 'Inter, system-ui, sans-serif' };

  const handleClick = () => {
    if (showModal) {
      setIsModalOpen(true);
    }
  };

  // If showModal is true, render as button with modal
  if (showModal) {
    return (
      <>
        <button onClick={handleClick} className={commonStyles} style={fontStyle}>
          {children}
        </button>

        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Preise"
          message="Unsere Preise werden in Kürze veröffentlicht. Kontaktieren Sie uns gerne für eine individuelle Beratung und ein persönliches Angebot."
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

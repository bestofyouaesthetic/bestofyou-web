import React from 'react';
import SimpleModal from './SimpleModal';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  isFeatureLive?: boolean;
  disabledTitle?: string;
  disabledMessage?: string;
  className?: string;
}

export default function NavItem({
  href,
  children,
  isFeatureLive = true,
  disabledTitle,
  disabledMessage,
  className = '',
}: NavItemProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const commonStyles = `text-gray-700 hover:text-[#C7B78B] font-light transition-colors ${className}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    if (!isFeatureLive && disabledTitle && disabledMessage) {
      setIsModalOpen(true);
    }
  };

  // If feature is not live and has disabled info, render as button with modal
  if (!isFeatureLive && disabledTitle && disabledMessage) {
    return (
      <>
        <button onClick={handleClick} className={commonStyles} style={fontStyle}>
          {children}
        </button>

        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={disabledTitle}
          message={disabledMessage}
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

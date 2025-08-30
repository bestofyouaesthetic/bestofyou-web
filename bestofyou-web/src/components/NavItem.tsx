import React from 'react';
import SimpleModal from './SimpleModal';
import { useFeatures } from '@/hooks/useFeatures';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  featureId: string;
  className?: string;
}

export default function NavItem({ href, children, featureId, className = '' }: NavItemProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const { isEnabled, shouldShowModal, getFeature } = useFeatures();
  const feature = getFeature(featureId);

  const commonStyles = `text-gray-700 hover:text-[#C7B78B] font-light transition-colors ${className}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    if (
      !isEnabled(featureId) &&
      shouldShowModal(featureId) &&
      feature?.modalTitle &&
      feature?.modalMessage
    ) {
      setIsModalOpen(true);
    }
  };

  // If feature is not enabled and has modal info, render as button with modal
  if (
    !isEnabled(featureId) &&
    shouldShowModal(featureId) &&
    feature?.modalTitle &&
    feature?.modalMessage
  ) {
    return (
      <>
        <button onClick={handleClick} className={commonStyles} style={fontStyle}>
          {children}
        </button>

        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={feature.modalTitle}
          message={feature.modalMessage}
        />
      </>
    );
  }

  // If feature is disabled but doesn't show modal, render as disabled span
  if (!isEnabled(featureId)) {
    return (
      <span className={`${commonStyles} cursor-not-allowed opacity-50`} style={fontStyle}>
        {children}
      </span>
    );
  }

  // Otherwise render as normal link
  return (
    <a href={href} className={commonStyles} style={fontStyle}>
      {children}
    </a>
  );
}

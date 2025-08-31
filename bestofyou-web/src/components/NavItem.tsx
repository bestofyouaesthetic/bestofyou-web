import React, { useState } from 'react';
import SimpleModal from './SimpleModal';
import { useFeatures } from '@/hooks/useFeatures';

interface NavItemProps {
  href: string;
  children: React.ReactNode;
  featureId?: string;
  className?: string;
}

export default function NavItem({ href, children, featureId, className = '' }: NavItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isEnabled, shouldShowModal, getFeature } = useFeatures();

  const commonStyles = `text-gray-700 hover:text-[#C7B78B] transition-colors font-light ${className}`;
  const fontStyle = { fontFamily: 'Inter, system-ui, sans-serif' };

  const handleClick = () => {
    setIsModalOpen(true);
  };

  // If no featureId is provided, render as normal link
  if (!featureId) {
    return (
      <a href={href} className={commonStyles} style={fontStyle}>
        {children}
      </a>
    );
  }

  // Get feature state
  const feature = getFeature(featureId);

  // Debug logging
  console.log('NavItem Debug:', {
    featureId,
    feature,
    isEnabled: isEnabled(featureId),
    shouldShowModal: shouldShowModal(featureId),
    hasModalTitle: !!feature?.modalTitle,
    hasModalMessage: !!feature?.modalMessage,
  });

  // If feature is not enabled and has modal info, render as button with modal
  if (
    !isEnabled(featureId) &&
    shouldShowModal(featureId) &&
    feature?.modalTitle &&
    feature?.modalMessage
  ) {
    console.log('Rendering modal for feature:', featureId, 'with message:', feature.modalMessage);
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

  // If feature is disabled and doesn't show modal, don't render anything
  if (!isEnabled(featureId)) {
    return null;
  }

  // Otherwise render as normal link
  return (
    <a href={href} className={commonStyles} style={fontStyle}>
      {children}
    </a>
  );
}

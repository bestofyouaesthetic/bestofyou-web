import React from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string | React.ReactNode;
  linkText?: string;
  linkUrl?: string;
}

export default function SimpleModal({
  isOpen,
  onClose,
  title,
  message,
  linkText,
  linkUrl,
}: SimpleModalProps) {
  const router = useRouter();

  if (!isOpen) return null;

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose(); // Close the modal first
    if (linkUrl) {
      if (linkUrl.startsWith('#')) {
        // Handle anchor links
        setTimeout(() => {
          const element = document.querySelector(linkUrl);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      } else {
        // Handle regular navigation
        router.push(linkUrl);
      }
    }
  };

  // Use portal to render modal at document body level
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-lg shadow-xl p-8 max-w-md w-full mx-4 transform transition-all">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Content */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">{title}</h3>
          <div className="text-gray-600 mb-6 leading-relaxed">
            {typeof message === 'string'
              ? message.split('\n\n').map((paragraph, index) => (
                  <p key={index} className={index > 0 ? 'mt-4' : ''}>
                    {paragraph}
                  </p>
                ))
              : message}
          </div>

          {/* Optional link */}
          {linkText && linkUrl && (
            <div className="mb-6">
              <button
                onClick={handleLinkClick}
                className="inline-flex items-center text-[#c7a97c] hover:text-[#E8DCC0] font-medium transition-colors cursor-pointer"
              >
                {linkText}
              </button>
            </div>
          )}

          {/* Action button */}
          <button
            onClick={onClose}
            className="bg-[#c7a97c] text-white px-6 py-3 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors font-medium"
          >
            Verstanden
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

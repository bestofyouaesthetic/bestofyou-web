interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function MobileMenuToggle({ isOpen, onToggle }: MobileMenuToggleProps) {
  return (
    <div className="lg:hidden">
      <button
        onClick={onToggle}
        className="flex items-center justify-center w-8 h-8 text-gray-700 hover:text-gray-900 transition-colors"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        type="button"
      >
        {isOpen ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg className="w-7 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 6h22M1 12h10M1 18h18"
            />
          </svg>
        )}
      </button>
    </div>
  );
}

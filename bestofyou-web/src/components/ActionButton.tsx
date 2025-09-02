import React from 'react';
import Link from 'next/link';

interface ActionButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  icon?: 'down' | 'up' | 'none';
  disabled?: boolean;
}

export default function ActionButton({
  children,
  className = '',
  variant = 'primary',
  fullWidth = false,
  href,
  onClick,
  icon = 'none',
  disabled = false,
}: ActionButtonProps) {
  const baseClasses = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${fullWidth ? 'w-full' : 'w-fit'} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`;

  const variantClasses = {
    primary: 'bg-[#c7a97c] text-white hover:bg-[#E8DCC0] hover:text-[#7A4D32]',
    secondary:
      'bg-[#2C2C2C] border border-[#C7B78B] text-[#C7B78B] hover:bg-[#C7B78B] hover:text-[#2C2C2C]',
  };

  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const renderIcon = () => {
    if (icon === 'none') return null;

    const iconClass = 'w-4 h-4 transition-transform duration-200';

    if (icon === 'down') {
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      );
    }

    if (icon === 'up') {
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      );
    }

    return null;
  };

  const content = (
    <>
      {children}
      {renderIcon()}
    </>
  );

  if (href && !onClick) {
    return (
      <Link
        href={href}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        style={fontStyle}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={fontStyle}
    >
      {content}
    </button>
  );
}

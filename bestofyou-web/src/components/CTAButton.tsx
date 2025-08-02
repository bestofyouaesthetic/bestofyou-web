import Link from 'next/link';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

export default function CTAButton({ 
  href, 
  children, 
  className = '', 
  variant = 'primary',
  fullWidth = false
}: CTAButtonProps) {
  const baseClasses = `inline-block px-6 py-3 rounded-lg font-light transition-colors tracking-[0.1em] text-sm ${fullWidth ? 'w-full' : 'w-fit'}`;
  
  const variantClasses = {
    primary: 'bg-gray-800 text-white hover:bg-gray-700',
    secondary: 'bg-[#c7a97c] text-white hover:bg-[#E8DCC0] hover:text-[#7A4D32] font-medium uppercase tracking-wide'
  };

  return (
    <Link
      href={href}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
} 
'use client';

import { usePathname, useRouter } from 'next/navigation';

interface LanguageSwitcherProps {
  currentLang: string;
}

export default function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    const segments = pathname.split('/');
    segments[1] = newLang; // Replace the language segment
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <select
      value={currentLang}
      onChange={handleLangChange}
      className="border rounded px-2 py-1 text-sm"
      aria-label="Change language"
    >
      <option value="de">DE</option>
      <option value="ar">AR</option>
    </select>
  );
}

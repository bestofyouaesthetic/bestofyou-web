import React from 'react';

interface MenuCategoryProps {
  title: string;
  items: string[];
}

export default function MenuCategory({ title, items }: MenuCategoryProps) {
  // Sort items alphabetically
  const sortedItems = [...items].sort((a, b) => a.localeCompare(b, 'de'));

  return (
    <div className="h-full">
      <div className="font-semibold text-lg uppercase text-[#7A4D32] py-2 border-b border-[#C7B78B] mb-2 tracking-wide h-16 flex items-center leading-tight">
        <span className="break-words">{title}</span>
      </div>
      <ul className="space-y-1">
        {sortedItems.map((item, index) => (
          <li key={index}>
            <a
              href="#"
              className="block py-1 text-base text-[#7A4D32] hover:text-[#f9f6f0] focus:text-[#f9f6f0] focus:outline-none transition-colors duration-150"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

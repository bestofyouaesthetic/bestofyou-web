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
      <div className="font-semibold text-sm text-[#7A4D32] py-2 border-b border-gray-200 mb-2 uppercase tracking-wide h-16 flex items-center leading-tight">
        <span className="break-words">{title}</span>
      </div>
      <ul className="space-y-1">
        {sortedItems.map((item, index) => (
          <li key={index}>
            <a
              href="#"
              className="block py-1 text-base text-gray-600 hover:text-[#7A4D32] transition-colors duration-150"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

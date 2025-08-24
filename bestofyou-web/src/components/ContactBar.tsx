import React from 'react';
import { DaysCountdown } from './DaysCountdown';

interface ContactBarProps {
  showCountdown?: boolean;
}

export default function ContactBar({ showCountdown = false }: ContactBarProps) {
  if (showCountdown) {
    return (
      <div className="bg-[#c7a97c] py-1">
        <div className="max-w-7xl mx-auto px-6">
          <DaysCountdown />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#c7a97c] py-2">
      <div className="max-w-7xl mx-auto px-6">
        <ul className="flex justify-end items-center m-0 space-x-6">
          <li>
            <a
              href="tel:+4915563299932"
              className="flex items-center text-white hover:text-[#C7B78B] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                <path d="M49.8,40.7l11.5,6.4c1.7,0.9,2.4,2.9,1.7,4.7c-3.1,9-12.9,13.7-21.9,10.6c-0.1,0-0.2-0.1-0.2-0.1C22.5,55.7,8,41.3,1.5,22.9C-1.7,13.9,2.9,4.1,11.8,0.8c0.1,0,0.2-0.1,0.2-0.1c1.8-0.7,3.8,0.1,4.7,1.7L23.1,14c1,1.8,0.8,4-0.6,5.5l-5.4,6.1c4,9.5,11.6,17.1,21.1,21.1l6.1-5.4C45.8,39.9,48,39.7,49.8,40.7L49.8,40.7z" />
              </svg>
              <span className="font-bold text-white ml-2">+49 155 63299932</span>
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/bestofyou_aesthetic/"
              target="_blank"
              className="text-white hover:text-[#C7B78B] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                <path d="M43.8,0.3H20.1C9.2,0.3,0.4,9.1,0.4,20v23.7c0,10.9,8.8,19.7,19.7,19.7h23.7c10.9,0,19.7-8.8,19.7-19.7V20C63.6,9.1,54.7,0.3,43.8,0.3z M57.6,43.7c0,7.6-6.2,13.8-13.8,13.8H20.1c-7.6,0-13.8-6.2-13.8-13.8V20c0-7.6,6.2-13.8,13.8-13.8h23.7c7.6,0,13.8,6.2,13.8,13.8V43.7z" />
                <path d="M32,16c-8.7,0-15.8,7.1-15.8,15.8S23.3,47.6,32,47.6s15.8-7.1,15.8-15.8S40.7,16,32,16L32,16z M32,41.7c-5.5,0-9.9-4.4-9.9-9.9S26.5,22,32,22s9.9,4.4,9.9,9.9C41.8,37.3,37.4,41.7,32,41.7z" />
                <ellipse cx="49" cy="14.9" rx="2.1" ry="2.1" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/4915563299932"
              className="text-white hover:text-[#C7B78B] transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                <path d="M48.7,5.1C33.9-4.1,14.4,0.4,5.2,15.2C-1.3,25.5-1.2,38.7,5.4,49L0.5,61.7c-0.3,0.7,0.1,1.4,0.8,1.7c0.2,0.1,0.3,0.1,0.5,0.1c0.2,0,0.3,0,0.4-0.1l13.2-4.7c14.8,9.2,34.3,4.7,43.5-10.1S63.5,14.3,48.7,5.1z M47.7,41.1c-0.7,3.8-4,6.6-7.9,6.6c-4.1,0-12.1-4.9-15.4-8.3c-3.3-3.3-8.3-11.3-8.3-15.4c0-3.9,2.8-7.2,6.6-7.9h2.6c0.5,0,0.9,0.3,1.2,0.7c0,0,1.6,3.2,2.6,5.2c1.2,2.3-1,5-2.3,6.2c0.8,2,1.9,3.8,3.4,5.3c1.5,1.5,3.3,2.6,5.3,3.4c1.3-1.3,3.9-3.5,6.2-2.3c2,1,5.2,2.6,5.2,2.6c0.5,0.2,0.7,0.7,0.7,1.2L47.7,41.1L47.7,41.1z" />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

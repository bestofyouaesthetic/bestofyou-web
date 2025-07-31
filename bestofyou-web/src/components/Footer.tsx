import React from 'react';
import Link from 'next/link';
import CookieSettingsButton from './CookieSettingsButton';

export default function Footer() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  // Try to extract the language from the current path, fallback to 'de'
  const langMatch = pathname.match(/^\/(\w{2})/);
  const lang = langMatch ? langMatch[1] : 'de';

  return (
    <footer className="bg-[#2C2C2C] text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Section - Practice Information */}
          <div>
            {/* Section Title */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
                <span className="text-sm font-medium text-[#C7B78B] tracking-wide uppercase">
                  UNSERE PRAXIS
                </span>
              </div>
            </div>

            {/* Practice Name */}
            <div className="mb-8">
              <h3 className="text-3xl font-serif font-light text-white mb-6">
                Best of You Aesthetics
              </h3>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h4 className="text-white font-medium mb-2">Best of You Aesthetics Bonn</h4>
                <p className="text-white text-sm">Am Michaelshof 4A 3.OG</p>
                <p className="text-white text-sm">53177 Bonn</p>
              </div>

              {/* Working Hours */}
              <div>
                <p className="text-white text-sm">Mo. - Sa.</p>
                <p className="text-white text-sm">11:00 - 19:00 Uhr</p>
              </div>

              {/* Appointment Button */}
              <button className="bg-gradient-to-r from-[#7A4D32] to-[#C7B78B] text-white px-6 py-3 rounded-lg font-medium hover:from-[#683C27] hover:to-[#B8A67A] transition-colors">
                Termin buchen
              </button>
            </div>
          </div>

          {/* Right Section - Treatments */}
          <div>
            {/* Section Title */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
                <span className="text-sm font-medium text-[#C7B78B] tracking-wide uppercase">
                  BEHANDLUNGEN
                </span>
              </div>
            </div>

            {/* Treatments List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <Link
                  href={`/${lang}/behandlungen/botox`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Botox®-Behandlung
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Hyaluron-Behandlung
                </Link>
                <Link
                  href={`/${lang}/behandlungen/bodyshaping`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Fett-weg-Spritze
                </Link>
                <Link
                  href={`/${lang}/behandlungen/anti-aging`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Anti-Aging
                </Link>
              </div>
              <div className="space-y-3">
                <Link
                  href={`/${lang}/behandlungen/hyaluron/lippenaufspritzen`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Lippen aufspritzen
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/profhilo`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Profhilo®-Behandlung
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/jawlinecontouring`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Jawline
                </Link>
                <Link
                  href={`/${lang}/behandlungen`}
                  className="block text-white text-sm hover:text-[#C7B78B] transition-colors"
                >
                  Vor- & Nachsorge
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            {/* Copyright */}
            <div className="text-white">
              © {new Date().getFullYear()} Best of You Aesthetics GmbH
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white">
              <Link
                href={`/${lang}/datenschutz`}
                className="hover:text-[#C7B78B] transition-colors"
              >
                Datenschutz
              </Link>
              <Link href={`/${lang}/impressum`} className="hover:text-[#C7B78B] transition-colors">
                Impressum
              </Link>
              <CookieSettingsButton label="Cookie-Einstellungen" mode="settings" />
            </div>

            {/* Branding */}
            <div className="text-white text-sm">we create for you // best of you</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

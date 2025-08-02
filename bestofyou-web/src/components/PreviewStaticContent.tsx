/* eslint-disable @next/next/no-img-element */
import { Lang } from '@/types/translations';
import VipSubscribeForm from './VipSubscribeForm';
import MapSection from './MapSection';
import { DaysCountdown } from './DaysCountdown';

interface PreviewStaticContentProps {
  lang: Lang;
}

export function PreviewStaticContent({ lang }: PreviewStaticContentProps) {
  const isRTL = lang === 'ar';

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <div className="flex-1 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
          {/* Two Column Hero Section */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Image Column - First on mobile, second on desktop */}
            <div className="w-full md:w-1/2 flex items-center justify-center order-1 md:order-2">
              <img
                src="/countdown_girl2-removebg-preview.webp"
                alt="Aesthetic medicine illustration"
                width={600}
                height={800}
                className="h-auto max-h-[70vh] w-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Text Content Column - Second on mobile, first on desktop */}
            <div
              className={`w-full md:w-1/2 text-left h-full flex flex-col justify-center order-2 md:order-1`}
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {/* Brand Name */}
              <div className="flex items-center mb-6">
                <div className="w-8 h-px bg-gray-800 mr-4"></div>
                <span className="text-sm font-medium text-gray-800 tracking-wide">BEST OF YOU</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2 mb-8">
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800"
                  style={{ lineHeight: '1.3' }}
                >
                  Ihre Experten für
                  <br />
                  ästhetische
                  <br />
                  Behandlungen in
                  <br />
                  Bonn
                </h1>
              </div>

              {/* Days Countdown */}
              <DaysCountdown />

              {/* CTA Button - Hidden for now */}
              {/* <button className="bg-gray-800 text-white px-8 py-4 rounded-lg font-medium hover:bg-gray-700 transition-colors">
                LEISTUNGEN
              </button> */}
            </div>
          </div>

          {/* VIP List Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
            <div className="max-w-7xl mx-auto">
              {/* Two Column VIP Section - Mirroring the hero section */}
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                {/* Left Column - Title */}
                <div
                  className={`w-full md:w-1/2 text-center md:text-left h-full flex flex-col justify-center`}
                  dir={isRTL ? 'rtl' : 'ltr'}
                >
                  <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4">
                    Frühbucher-Rabatt sichern
                  </h2>
                </div>

                {/* Right Column - Form */}
                <div className="w-full md:w-1/2">
                  <VipSubscribeForm lang={lang} />
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12 max-w-4xl mx-auto">
            <MapSection lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}

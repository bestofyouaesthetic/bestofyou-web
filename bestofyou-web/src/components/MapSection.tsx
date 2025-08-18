import { Lang } from '@/types/translations';
import CookieConsent from './CookieConsent';

const mapSectionHeading = 'Unser Standort in Bonn';

interface MapSectionProps {
  lang: Lang;
  className?: string;
}

export default function MapSection({ lang, className = '' }: MapSectionProps) {
  return (
    <div className={`w-screen relative left-1/2 right-1/2 -mx-[50vw] pt-8 pb-20 ${className}`}>
      <section className="w-full max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-4 h-px bg-gray-300 mr-3"></div>
            <span className="text-sm font-medium text-gray-600 tracking-wide uppercase">
              STANDORT
            </span>
            <div className="w-4 h-px bg-gray-300 ml-3"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4">
            {mapSectionHeading}
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Am Michaelshof 4A, 3. OG • 53177 Bonn
          </p>
        </div>

        <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
          <CookieConsent lang={lang}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2727.964964234833!2d7.149874315601839!3d50.68376957951737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bee57a968dce6b:0xf4a67b0eb5c4d4a9!2sBest%20of%20You%20Aesthetics!5e0!3m2!1sde!2sde!4v1720790000000!5m2!1sde!2sde"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Best of You Aesthetics Standort Bonn"
            ></iframe>
          </CookieConsent>
        </div>
      </section>
    </div>
  );
}

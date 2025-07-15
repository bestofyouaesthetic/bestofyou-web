import { Lang } from '@/types/translations';
import CookieConsent from './CookieConsent';

const mapSectionHeading: Record<Lang, string> = {
  de: 'Bald für Sie im Herzen von Bonn Godesberg',
  en: 'Coming soon to the heart of Bonn Godesberg',
  ar: 'قريباً في قلب بون جودسبرج',
};

interface MapSectionProps {
  lang: Lang;
}

export default function MapSection({ lang }: MapSectionProps) {
  return (
    <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-beige-100 py-16">
      <section className="w-full max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-best mb-6 text-center">
          {mapSectionHeading[lang]}
        </h2>
        <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-md">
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

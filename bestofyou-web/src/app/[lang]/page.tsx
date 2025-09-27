import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import MapSection from '@/components/MapSection';
import HeroSection from '@/components/HeroSection';
import SingleColumnLayout from '@/components/SingleColumnLayout';
import AnimatedSection from '@/components/AnimatedSection';
import HomeTreatmentCards from '@/components/HomeTreatmentCards';
import JobAnnouncement from '@/components/JobAnnouncement';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  // Await the params before using them
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    notFound();
  }

  return (
    <div>
      <HeroSection
        bgColor="bg-gray-200"
        image={{
          src: '/homeGirlNew_cropped_more.webp',
          alt: 'Aesthetic medicine illustration',
        }}
        categoryBadge="BEST OF YOU"
        title={
          <>
            Ihre Experten für
            <br />
            ästhetische
            <br />
            Behandlungen in
            <br />
            Bonn
          </>
        }
        description="Eröffnung Ende September/Anfang Oktober 2025! Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für natürliche, strahlende Ergebnisse."
        cta={{
          href: `/${lang}/behandlungen`,
          text: 'LEISTUNGEN',
          icon: 'arrow-right',
        }}
      />

      {/* Treatment Cards Section - Now managed via CMS */}
      <HomeTreatmentCards lang={lang} />

      <AnimatedSection animation="bounceDown" delay={0} immediate={false}>
        <div id="vip-form">
          <SingleColumnLayout title="Frühbucher-Rabatt sichern" className="bg-gray-50">
            <VipSubscribeForm lang={lang} />
          </SingleColumnLayout>
        </div>
      </AnimatedSection>

      <AnimatedSection animation="bounceDown" delay={0} immediate={false}>
        <JobAnnouncement lang={lang} />
      </AnimatedSection>

      <AnimatedSection animation="bounceDown" delay={0} immediate={false}>
        <MapSection lang={lang} className="bg-gray-100" />
      </AnimatedSection>
    </div>
  );
}

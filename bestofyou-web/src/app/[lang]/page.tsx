import React from 'react';
import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';

// Force static rendering
export const dynamic = 'force-static';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import MapSection from '@/components/MapSection';
import HeroSection from '@/components/HeroSection';
import SingleColumnLayout from '@/components/SingleColumnLayout';
import AnimatedSection from '@/components/AnimatedSection';
import JobAnnouncement from '@/components/JobAnnouncement';
import TreatmentCardsSection from '@/components/TreatmentCardsSection';
import ContactSection from '@/components/ContactSection';
import FullWidthSection from '@/components/FullWidthSection';
import AnchorScrollHandler from '@/components/AnchorScrollHandler';
import { homePageData } from '@/types/page-data';
import { IconType } from '@/util/icons';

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
    <>
      <AnchorScrollHandler />
      <HeroSection
        bgColor={homePageData.heroSection.bgColor}
        image={homePageData.heroSection.image}
        categoryBadge={homePageData.heroSection.categoryBadge}
        title={
          <>
            {homePageData.heroSection.title.split('\n').map((line, index) => (
              <React.Fragment key={index}>
                {line}
                {index < homePageData.heroSection.title.split('\n').length - 1 && <br />}
              </React.Fragment>
            ))}
          </>
        }
        description={homePageData.heroSection.description}
        cta={
          homePageData.heroSection.cta
            ? {
                href: `/${lang}${homePageData.heroSection.cta.href}`,
                text: homePageData.heroSection.cta.text,
                icon: homePageData.heroSection.cta.icon as IconType,
              }
            : undefined
        }
      />

      {/* Treatment Cards Section */}
      <FullWidthSection>
        <TreatmentCardsSection
          title="Unsere Behandlungsbereiche"
          description="Entdecken Sie unsere spezialisierten Behandlungsbereiche für natürliche, strahlende Ergebnisse"
          cards={homePageData.treatmentCards}
          lang={lang}
        />
      </FullWidthSection>

      {/* Contact Section */}
      <ContactSection data={homePageData.contactSection} lang={lang} />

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
    </>
  );
}

import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import VIPSection from '@/components/VIPSection';
import ContactInfoSection from '@/components/ContactInfoSection';
import BenefitsSection from '@/components/BenefitsSection';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import ShoreCalendar from '@/components/ShoreCalendar';
import AnchorScrollHandler from '@/components/AnchorScrollHandler';
import { getTerminBuchenPageData } from '@/types/page-data';

interface TerminBuchenPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: TerminBuchenPageProps) {
  await params; // Resolve params but don't use lang in metadata

  return {
    title: 'Termin buchen - Best of You Aesthetics Bonn',
    description:
      'Vereinbaren Sie Ihren Termin für ästhetische Behandlungen in Bonn. Professionelle Beratung und moderne Behandlungsmethoden bei Best of You Aesthetics.',
  };
}

export default async function TerminBuchenPage({ params }: TerminBuchenPageProps) {
  const { lang } = await params;
  const pageData = getTerminBuchenPageData();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Anchor Scroll Handler for smooth scrolling */}
      <AnchorScrollHandler delay={200} />

      {/* Hero Section */}
      <GenericHeader
        topText={pageData.heroSection.topText}
        mainTitle={pageData.heroSection.mainTitle}
      />

      {/* Shore Calendar Section */}
      <section
        id="appointment-form"
        className="relative border-0 outline-none bg-white w-full scroll-mt-48"
      >
        <div className="container-content-y-8">
          <ShoreCalendar
            title="Termin buchen"
            description="Wählen Sie einen passenden Termin für Ihre Beratung oder Behandlung"
          />
        </div>
      </section>

      {/* VIP Discount Section */}
      <VIPSection
        title={pageData.vipSection.title}
        subtitle={pageData.vipSection.subtitle}
        description={pageData.vipSection.description}
        primaryButton={pageData.vipSection.primaryButton}
        secondaryButton={pageData.vipSection.secondaryButton}
        lang={lang}
      />

      {/* Contact Information Section */}
      <section className="relative border-0 outline-none bg-gray-50 w-full">
        <div className="container-content-y-8">
          <ContactInfoSection
            address={pageData.contactInfo.address}
            phone={pageData.contactInfo.phone}
            email={pageData.contactInfo.email}
            hours={pageData.contactInfo.hours}
          />
        </div>
      </section>

      {/* Benefits Section */}
      <BenefitsSection title={pageData.benefits.title} items={pageData.benefits.items} />

      {/* VIP Form Section */}
      <section
        id="vip-form"
        className="relative border-0 outline-none bg-gray-50 w-full scroll-mt-48"
      >
        <div className="container-content-y-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-serif font-light text-gray-800 mb-4">
                Frühbucher-Rabatt sichern
              </h2>
              <p className="text-lg text-gray-600">
                Melden Sie sich für unsere VIP-Liste an und sichern Sie sich Ihren exklusiven Rabatt
                von 20% für Ihre erste Behandlung.
              </p>
            </div>
            <VipSubscribeForm lang={lang} />
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

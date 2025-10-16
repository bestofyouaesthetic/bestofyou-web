import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FAQSection from '@/components/FAQSection';
import AnimatedSection from '@/components/AnimatedSection';
import { IconType } from '@/util/icons';
import { TreatmentPageContent } from '@/data/treatment-pages';

interface TreatmentPageLayoutProps {
  lang: Lang;
  pageData: TreatmentPageContent;
  imageSrc: string;
  imageAlt: string;
}

export default function TreatmentPageLayout({
  lang,
  pageData,
  imageSrc,
  imageAlt,
}: TreatmentPageLayoutProps) {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        image={{ src: imageSrc, alt: imageAlt }}
        categoryBadge={pageData.hero.categoryBadge}
        title={<>{pageData.hero.title}</>}
        description={pageData.hero.description}
        bgColor={pageData.hero.bgColor}
        cta={{
          href: `/${lang}/${pageData.hero.cta.href}`,
          text: pageData.hero.cta.text,
          icon: pageData.hero.cta.icon as IconType,
        }}
      />

      {/* Treatment Overview & How It Works */}
      <AnimatedSection animation="bounceDown" delay={0}>
        <FlexibleTwoColumnLayout
          leftContent={
            <TextSection title={pageData.overview.title} text={pageData.overview.text} />
          }
          rightContent={
            <TextSection title={pageData.howItWorks.title} text={pageData.howItWorks.text} />
          }
          leftOrder="first"
          rightOrder="second"
          leftBorder={true}
          rightBorder={true}
        />
      </AnimatedSection>

      {/* Key Information */}
      <AnimatedSection animation="bounceDown" delay={200}>
        <div className="container-content-y-8 bg-white">
          <TreatmentCategoryShortInfo data={pageData.keyInfo} />
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection animation="bounceDown" delay={400}>
        <div className="container-content-y-8 bg-gray-50">
          <TextSection title={pageData.benefits.title} text={pageData.benefits.text} />
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection animation="bounceDown" delay={600}>
        <div className="container-content-y-8 bg-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-light text-gray-800 mb-4">
              {pageData.faq.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{pageData.faq.subtitle}</p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FAQSection items={pageData.faq.items} />
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection animation="bounceDown" delay={800}>
        <section className="relative border-0 outline-none bg-gray-50 w-full">
          <div className="container-content-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-serif font-light text-gray-800 mb-6">
                {pageData.cta.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                {pageData.cta.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`/${lang}/${pageData.cta.primaryButton.href}`}
                  className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors duration-200"
                >
                  {pageData.cta.primaryButton.text}
                </a>
                <a
                  href={`/${lang}/${pageData.cta.secondaryButton.href}`}
                  className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
                >
                  {pageData.cta.secondaryButton.text}
                </a>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}

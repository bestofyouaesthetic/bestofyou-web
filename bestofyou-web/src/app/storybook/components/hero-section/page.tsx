'use client';

import React from 'react';
import HeroSection from '@/components/HeroSection';
import Accordion from '@/components/Accordion';

export default function HeroSectionStorybook() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">HeroSection Component</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">HeroSection Variants</h2>
          <p className="text-sm text-gray-600 mb-6">
            Reusable hero section component with configurable content, images, and background
            colors.
          </p>

          <div className="space-y-8">
            {/* Home Page Variant */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                Home Page Hero (White Background)
              </h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <HeroSection
                  image={{
                    src: '/home2.png',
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
                  description="Entdecken Sie unsere professionellen ästhetischen Behandlungen in Bonn. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für natürliche, strahlende Ergebnisse."
                  cta={{
                    href: '/de/behandlungen',
                    text: 'LEISTUNGEN',
                  }}
                  bgColor="bg-white"
                  contained
                />
              </div>
            </div>

            {/* Botox Treatment Variant */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                Botox® Treatment Hero (Gray Background)
              </h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <HeroSection
                  image={{
                    src: '/botox_3_tr_cropped_square.png',
                    alt: 'Botox treatment illustration',
                  }}
                  categoryBadge="Botox®"
                  title={
                    <>
                      Professionelle
                      <br />
                      Botox® Behandlungen
                      <br />
                      in Bonn
                    </>
                  }
                  description="Erfahren Sie mehr über unsere professionellen Botox® Behandlungen. Reduzieren Sie Falten und erreichen Sie ein natürliches, jugendliches Aussehen mit unseren bewährten Methoden."
                  cta={{
                    href: '/de/behandlungen/botox',
                    text: 'TERMIN BUCHEN',
                    icon: 'CALENDAR',
                  }}
                  bgColor="bg-gray-100"
                  contained
                />
              </div>
            </div>

            {/* Without CTA Example */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Hero Section without CTA</h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <HeroSection
                  image={{
                    src: '/countdown_girl2-removebg-preview.webp',
                    alt: 'Medical aesthetics',
                  }}
                  categoryBadge="INFORMATION"
                  title={
                    <>
                      Über unsere
                      <br />
                      Praxis
                    </>
                  }
                  description="Willkommen in unserer modernen Praxis für ästhetische Medizin. Hier finden Sie alle Informationen über unsere Behandlungen und unser qualifiziertes Team."
                  bgColor="bg-gray-50"
                  contained
                />
              </div>
            </div>

            {/* Single Line Title Example */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Single Line Title</h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <HeroSection
                  image={{
                    src: '/newAestheticsFrau.png',
                    alt: 'Aesthetic treatments',
                  }}
                  categoryBadge="HYALURON"
                  title="Hyaluron Behandlungen"
                  description="Natürliche Volumengebung und Faltenglättung mit hochwertiger Hyaluronsäure. Für sichtbar jüngere und frischere Ausstrahlung."
                  cta={{
                    href: '/de/behandlungen/hyaluron',
                    text: 'MEHR ERFAHREN',
                  }}
                  bgColor="bg-gray-100"
                  contained
                />
              </div>
            </div>

            <Accordion title="Usage Examples">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Basic Hero Section</h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title="Your Title"
  description="Your description text..."
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Hero Section with CTA</h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title="Your Title"
  description="Your description text..."
  cta={{
    href: '/link',
    text: 'BUTTON TEXT',
  }}
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Hero Section with CTA and Icon
                  </h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title="Your Title"
  description="Your description text..."
  cta={{
    href: '/link',
    text: 'BUTTON TEXT',
    icon: 'CALENDAR',
  }}
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Custom Background Color
                  </h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title="Your Title"
  description="Your description text..."
  bgColor="bg-white"
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Contained Layout (for Storybook)
                  </h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title="Your Title"
  description="Your description text..."
  contained
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    Multi-line Title with JSX
                  </h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  categoryBadge="CATEGORY"
  title={
    <>
      First Line
      <br />
      Second Line
      <br />
      Third Line
    </>
  }
  description="Your description text..."
/>`}
                  </pre>
                </div>
              </div>
            </Accordion>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h3 className="text-sm font-medium text-blue-800 mb-2">Props Interface</h3>
              <pre className="text-xs text-blue-700 overflow-x-auto">
                {`interface HeroSectionProps {
  image: {
    src: string;
    alt: string;
  };
  category: string;
  title: React.ReactNode;
  description: string;
  cta?: {
    href: string;
    text: string;
    icon?: 'CALENDAR';
  };
  bgColor?: string; // Tailwind class, default: 'bg-gray-100'
  contained?: boolean; // For Storybook or contained layouts
}`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

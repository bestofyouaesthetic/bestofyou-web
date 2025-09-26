'use client';

import React, { useState } from 'react';
import GenericHeader from '@/components/GenericHeader';
import GenericTwoColumnSection from '@/components/GenericTwoColumnSection';
import SingleColumnLayout from '@/components/SingleColumnLayout';
import TextSection from '@/components/TextSection';
import ContactForm from '@/components/ContactForm';
import CTAButton from '@/components/CTAButton';
import Shield from '@/components/Shield';
import HeroSection from '@/components/HeroSection';
import Accordion from '@/components/Accordion';
import StorybookNavigation from '@/components/StorybookNavigation';
import { DaysCountdown } from '@/components/DaysCountdown';

export default function StorybookPage() {
  const [activeComponent, setActiveComponent] = useState('logo');

  const renderComponent = () => {
    switch (activeComponent) {
      case 'logo':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Logo Assets</h1>


              {/* Logo Assets */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Assets</h2>
                <p className="text-sm text-gray-600 mb-6">
                  All logo and brand SVG assets available in the project.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Logo 1 - Website Horizontal */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Logo 1 - Website Horizontal</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/logo_1_website_horizontal.svg" 
                        alt="Logo 1 - Website Horizontal" 
                        className="max-h-32 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/logo_1_website_horizontal.svg</p>
                  </div>

                  {/* Logo 2 - Vertical */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Logo 2 - Vertical</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center aspect-square">
                      <img 
                        src="/logos/logo_2_vertical.svg" 
                        alt="Logo 2 - Vertical" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/logo_2_vertical.svg</p>
                  </div>
                </div>
              </div>

              {/* Brand Assets */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Brand Assets</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Brand-related assets (PNG format).
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Brand Face Color */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Brand Face Color</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/brand_faceColor.png" 
                        alt="Brand Face Color" 
                        className="max-h-32 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/brand_faceColor.png</p>
                  </div>

                  {/* Brand Face Color Darkened */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Brand Face Color Darkened</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/brand_faceColorDarkened.png" 
                        alt="Brand Face Color Darkened" 
                        className="max-h-32 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/brand_faceColorDarkened.png</p>
                  </div>

                  {/* Brand Website Color */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Brand Website Color</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/brand_WebsiteColor.png" 
                        alt="Brand Website Color" 
                        className="max-h-32 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/brand_WebsiteColor.png</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'generic-header':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">GenericHeader Component</h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">GenericHeader Variants</h2>
                <p className="text-sm text-gray-600 mb-6">
                  Generic header component with configurable top text and main title. Can be used
                  for any page or section.
                </p>

                <div>
                  <div className="border border-gray-200 rounded overflow-hidden">
                    <GenericHeader
                      topText="BEST OF YOU"
                      mainTitle="Ästhetische Behandlungen in Bonn"
                    />
                  </div>
                </div>
              </div>

              {/* Props Documentation */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Props</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700">topText</h3>
                    <p className="text-sm text-gray-600">
                      Top decorative text (optional, defaults to &quot;TOP TEXT&quot;)
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">mainTitle</h3>
                    <p className="text-sm text-gray-600">
                      Main title text (optional, defaults to &quot;Main Title&quot;)
                    </p>
                  </div>
                </div>
              </div>

              {/* Usage Examples */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Usage Examples</h2>
                <Accordion title="Basic Usage">
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<GenericHeader 
  topText="BEST OF YOU"
  mainTitle="Ästhetische Behandlungen in Bonn"
/>`}
                  </pre>
                </Accordion>
                <Accordion title="With Defaults">
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<GenericHeader />`}
                  </pre>
                </Accordion>
                <Accordion title="Custom Top Text Only">
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<GenericHeader 
  topText="CUSTOM BRAND"
/>`}
                  </pre>
                </Accordion>
              </div>
            </div>
          </div>
        );

      case 'generic-two-column-section':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">
                GenericTwoColumnSection Component
              </h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  GenericTwoColumnSection Variants
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  Generic two-column section component with configurable image position, content,
                  and button.
                </p>

                <div className="space-y-8">
                  {/* Image Left Variant */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 mb-4">Image on Left</h3>
                    <div className="border border-gray-200 rounded overflow-hidden">
                      <GenericTwoColumnSection
                        image={{
                          src: '/faltenbehandlung.png',
                          alt: 'Woman with closed eyes and gentle smile',
                        }}
                        imagePosition="left"
                        title="Faltenbehandlungen"
                        description="Die Haut verändert sich im Laufe der Zeit durch Muskelbewegungen, altersbedingten Feuchtigkeitsverlust oder Umwelteinflüssen. Wir behandeln verschiedene Arten von Falten und bieten zahlreiche Möglichkeiten, die Haut wieder fest und frisch erscheinen zu lassen."
                        button={{
                          text: 'ALLE FALTENBEHANDLUNGEN',
                          href: '/de/behandlungen/anti-aging',
                        }}
                      />
                    </div>
                  </div>

                  {/* Image Right Variant */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 mb-4">Image on Right</h3>
                    <div className="border border-gray-200 rounded overflow-hidden">
                      <GenericTwoColumnSection
                        image={{
                          src: '/faltenbehandlung.webp',
                          alt: 'Woman with closed eyes and gentle smile',
                        }}
                        imagePosition="right"
                        title="Anti-Aging Behandlungen"
                        description="Moderne Behandlungsmethoden für natürliche Verjüngung und Hautverbesserung. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für strahlende, jugendliche Haut."
                        button={{
                          text: 'MEHR ERFAHREN',
                          href: '/de/behandlungen/anti-aging',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Props Documentation */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Props</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-gray-700">image</h3>
                    <p className="text-sm text-gray-600">
                      Image object with src and alt properties
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">imagePosition</h3>
                    <p className="text-sm text-gray-600">
                      Position of image: &quot;left&quot; or &quot;right&quot;
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">title</h3>
                    <p className="text-sm text-gray-600">Section title text</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">description</h3>
                    <p className="text-sm text-gray-600">Section description text</p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">button</h3>
                    <p className="text-sm text-gray-600">
                      Button object with text and href properties
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">className</h3>
                    <p className="text-sm text-gray-600">Optional additional CSS classes</p>
                  </div>
                </div>
              </div>

              {/* Usage Examples */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Usage Examples</h2>
                <Accordion title="Basic Usage - Image Left">
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<GenericTwoColumnSection
  image={{
    src: "/image.jpg",
    alt: "Description"
  }}
  imagePosition="left"
  title="Section Title"
  description="Section description text goes here..."
  button={{
    text: "BUTTON TEXT",
    href: "/link"
  }}
/>`}
                  </pre>
                </Accordion>
                <Accordion title="Image Right">
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<GenericTwoColumnSection
  image={{
    src: "/image.jpg",
    alt: "Description"
  }}
  imagePosition="right"
  title="Section Title"
  description="Section description text goes here..."
  button={{
    text: "BUTTON TEXT",
    href: "/link"
  }}
/>`}
                  </pre>
                </Accordion>
              </div>
            </div>
          </div>
        );

      case 'shield':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">Shield Component & Assets</h1>

              {/* Shield Component */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Shield Component</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Physical shield designs for clinic elevator and street entry.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Shield 1 (Default)</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <Shield variant="schild_1" className="max-h-32" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Shield 2</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <Shield variant="schild_2" className="max-h-32" />
                    </div>
                  </div>
                </div>

                <Accordion title="Component Usage Examples">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Default Shield</h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<Shield />`}
                      </pre>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Shield 2 Variant</h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<Shield variant="schild_2" />`}
                      </pre>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">With Custom Styling</h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<Shield className="max-h-32" variant="schild_1" />`}
                      </pre>
                    </div>
                  </div>
                </Accordion>
              </div>

              {/* Shield Assets */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">Shield Assets</h2>
                <p className="text-sm text-gray-600 mb-6">
                  All shield SVG assets available in the project.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Schild 1 */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Schild 1</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/schild_1.svg" 
                        alt="Schild 1" 
                        className="max-h-24 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/schild_1.svg</p>
                  </div>

                  {/* Schild 2 */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Schild 2</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50 flex items-center justify-center">
                      <img 
                        src="/logos/schild_2.svg" 
                        alt="Schild 2" 
                        className="max-h-24 w-auto"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">/logos/schild_2.svg</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'cta-button':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">CTA Button Component</h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">CTA Button Component</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Reusable call-to-action button with consistent styling.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Primary CTA Button (Gray)
                    </h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50">
                      <CTAButton href="/de/behandlungen">BEHANDLUNGEN</CTAButton>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Secondary CTA Button (Gold)
                    </h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50">
                      <CTAButton href="/de/termin-buchen" variant="secondary">
                        TERMIN BUCHEN
                      </CTAButton>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Full Width Button</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50">
                      <CTAButton href="/de/termin-buchen" variant="secondary" fullWidth>
                        TERMIN BUCHEN
                      </CTAButton>
                    </div>
                  </div>

                  <Accordion title="Usage Examples">
                    <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                      {`<CTAButton href="/de/behandlungen">
  BEHANDLUNGEN
</CTAButton>

<CTAButton href="/de/termin-buchen" variant="secondary">
  TERMIN BUCHEN
</CTAButton>

<CTAButton href="/de/termin-buchen" variant="secondary" fullWidth>
  TERMIN BUCHEN
</CTAButton>`}
                    </pre>
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        );

      case 'hero-section':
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
                        category="BEST OF YOU"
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
                        category="Botox®"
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

                  <Accordion title="Usage Examples">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">
                          Basic Hero Section
                        </h3>
                        <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                          {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  category="CATEGORY"
  title="Your Title"
  description="Your description text..."
/>`}
                        </pre>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-700 mb-2">
                          Hero Section with CTA
                        </h3>
                        <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                          {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  category="CATEGORY"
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
                          Custom Background Color
                        </h3>
                        <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                          {`<HeroSection
  image={{
    src: '/image.jpg',
    alt: 'Description',
  }}
  category="CATEGORY"
  title="Your Title"
  description="Your description text..."
  bgColor="bg-white"
/>`}
                        </pre>
                      </div>
                    </div>
                  </Accordion>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                    <h3 className="text-sm font-medium text-blue-800 mb-2">Props Interface</h3>
                    <pre className="text-xs text-blue-700 overflow-x-auto">
                      {`interface HeroSectionProps {
  image: { src: string; alt: string; };
  category: string;
  title: React.ReactNode;
  description: string;
  cta?: { href: string; text: string; icon?: 'CALENDAR'; };
  bgColor?: string; // Default: 'bg-gray-100'
  contained?: boolean; // For Storybook or contained layouts
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'single-column-layout':
        return (
          <div className="p-8">
            <div className="max-w-6xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">
                SingleColumnLayout Component
              </h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  SingleColumnLayout Variants
                </h2>
                <p className="text-sm text-gray-600 mb-6">
                  Single column layout component with title on top and content below. Perfect for
                  forms and centered content.
                </p>

                <div className="space-y-8">
                  {/* Basic Single Column Layout */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 mb-4">
                      Basic Single Column Layout
                    </h3>
                    <div className="border border-gray-200 rounded overflow-hidden">
                      <SingleColumnLayout title="Frühbucher-Rabatt sichern" className="bg-gray-50">
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                          <p className="text-gray-600 text-center">
                            This is where your content would go - like a form or other components.
                          </p>
                        </div>
                      </SingleColumnLayout>
                    </div>
                  </div>

                  {/* With Custom Styling */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-700 mb-4">With Custom Styling</h3>
                    <div className="border border-gray-200 rounded overflow-hidden">
                      <SingleColumnLayout
                        title="Custom Styled Title"
                        className="bg-blue-50"
                        titleClassName="text-blue-800"
                      >
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-blue-200">
                          <p className="text-blue-600 text-center">
                            Content with custom styling applied.
                          </p>
                        </div>
                      </SingleColumnLayout>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'text-section':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">TextSection Component</h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">TextSection Variants</h2>
                <p className="text-sm text-gray-600 mb-4">
                  A simple component for displaying centered text content with consistent styling.
                </p>

                <div className="space-y-6 mb-4">
                  {/* Default variant */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Default TextSection</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50">
                      <TextSection text="Wir sind für Sie da, wenn es um Ihre Fragen und detaillierte Informationen zu unseren Behandlungen geht. Nehmen Sie gerne Kontakt mit uns auf – vielleicht begrüßen wir Sie bald persönlich in unserer modernen Praxis im Herzen Bonns. Sie erreichen uns bequem per Telefon, E-Mail oder direkt über unser praktisches Kontaktformular. Wir freuen uns darauf, von Ihnen zu hören und Ihre individuellen Wünsche zu besprechen!" />
                    </div>
                  </div>

                  {/* Short text variant */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Short Text Content</h3>
                    <div className="border border-gray-200 rounded p-4 bg-gray-50">
                      <TextSection text="Ihre Zufriedenheit steht bei uns an erster Stelle. Daher gehen unsere Experten genauestens auf Ihre Fragen und Wünsche ein." />
                    </div>
                  </div>

                  {/* Custom styled variant */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Custom Background Color
                    </h3>
                    <div className="border border-gray-200 rounded p-4">
                      <TextSection
                        text="Entdecken Sie unsere vielfältigen Möglichkeiten, Ihre Gesichtshaut und das Dekolleté wieder straff und revitalisiert wirken zu lassen."
                        className="bg-blue-50"
                      />
                    </div>
                  </div>
                </div>

                <Accordion title="Usage Examples">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Basic Usage</h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<TextSection
  text="Your text content here..."
/>`}
                      </pre>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        With Custom Styling
                      </h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<TextSection
  text="Your text content here..."
  className="bg-blue-50 text-blue-800"
/>`}
                      </pre>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Props</h3>
                      <div className="bg-gray-100 p-3 rounded text-xs">
                        <div>
                          <strong>text:</strong> string (required) - The text content to display
                        </div>
                        <div>
                          <strong>className:</strong> string (optional) - Additional CSS classes for
                          custom styling
                        </div>
                      </div>
                    </div>
                  </div>
                </Accordion>
              </div>
            </div>
          </div>
        );

      case 'contact-form':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">ContactForm Component</h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="space-y-6 mb-4">
                  {/* Main form */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">
                      Contact Form (German)
                    </h3>
                    <div className="border border-gray-200 rounded p-6 bg-gray-50">
                      <ContactForm lang="de" />
                    </div>
                  </div>
                </div>

                <Accordion title="Component Features">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        ✨ Custom Validation
                      </h3>
                      <p className="text-xs text-gray-600">
                        No browser popups - custom validation with inline error messages for each
                        field.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        📧 Netlify Integration
                      </h3>
                      <p className="text-xs text-gray-600">
                        Automatically submits to Netlify Forms with notification emails to the team.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        🌐 Multi-language Support
                      </h3>
                      <p className="text-xs text-gray-600">
                        Supports German, English, and Arabic with proper RTL support.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        🔄 State Management
                      </h3>
                      <p className="text-xs text-gray-600">
                        Loading states, success messages, and form reset functionality.
                      </p>
                    </div>
                  </div>
                </Accordion>

                <Accordion title="Usage Examples">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Basic Usage</h3>
                      <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                        {`<ContactForm lang="de" />`}
                      </pre>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Props</h3>
                      <div className="bg-gray-100 p-3 rounded text-xs">
                        <div>
                          <strong>lang:</strong> Lang (required) - Language code (&apos;de&apos;,
                          &apos;en&apos;, &apos;ar&apos;)
                        </div>
                      </div>
                    </div>
                  </div>
                </Accordion>

                <Accordion title="Form Fields">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">📝 Required Fields</h3>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>
                          <strong>Name:</strong> Minimum 2 characters
                        </li>
                        <li>
                          <strong>E-Mail:</strong> Valid email format required
                        </li>
                        <li>
                          <strong>Nachricht:</strong> Minimum 10 characters
                        </li>
                        <li>
                          <strong>Consent:</strong> Must be checked to submit
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-700 mb-2">📞 Optional Fields</h3>
                      <ul className="text-xs text-gray-600 space-y-1">
                        <li>
                          <strong>Telefon:</strong> Optional phone number
                        </li>
                      </ul>
                    </div>
                  </div>
                </Accordion>
              </div>
            </div>
          </div>
        );

      case 'days-countdown':
        return (
          <div className="p-8">
            <div className="max-w-4xl">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">DaysCountdown Component</h1>

              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3">
                  DaysCountdown Component
                </h2>
                <p className="text-sm text-gray-600 mb-4">
                  A countdown component that displays the remaining days until the clinic opening.
                </p>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-2">Default Countdown</h3>
                    <div className="border border-gray-200 rounded p-4 bg-[#c7a97c]">
                      <DaysCountdown />
                    </div>
                  </div>

                  <Accordion title="Usage Examples">
                    <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                      {`<DaysCountdown />`}
                    </pre>
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <StorybookNavigation
        activeComponent={activeComponent}
        onComponentChange={setActiveComponent}
      />
      <div className="flex-1 overflow-auto">{renderComponent()}</div>
    </div>
  );
}

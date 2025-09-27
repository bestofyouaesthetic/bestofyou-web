'use client';

import React from 'react';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import Accordion from '@/components/Accordion';

export default function InteractiveTeaserSectionStorybook() {
  return (
    <div className="p-8">
      <div className="max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          InteractiveTeaserSection Component
        </h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            InteractiveTeaserSection Variants
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Interactive teaser section with expandable forms for VIP subscription and contact forms.
          </p>

          <div className="space-y-8">
            {/* VIP Teaser with Gradient */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                VIP Subscription Teaser (with Gradient)
              </h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <InteractiveTeaserSection
                  lang="de"
                  type="vip"
                  title="🎉 Exklusiv: Eröffnungsangebot - Bald verfügbar!"
                  description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der voraussichtlichen Eröffnung unserer Praxis."
                  buttonText="VIP-LISTE BEITRETEN"
                  hideButtonText="FORMULAR AUSBLENDEN"
                  buttonVariant="primary"
                  gradient={true}
                  sourcePath="/behandlungen/botox"
                />
              </div>
            </div>

            {/* Contact Teaser without Gradient */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">
                Contact Form Teaser (without Gradient)
              </h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <InteractiveTeaserSection
                  lang="de"
                  type="contact"
                  title="💬 Haben Sie Fragen oder Interesse?"
                  description="Möchten Sie mehr über unsere Botox®-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
                  buttonText="KONTAKTFORMULAR ÖFFNEN"
                  hideButtonText="FORMULAR AUSBLENDEN"
                  buttonVariant="secondary"
                  gradient={false}
                />
              </div>
            </div>

            {/* Secondary Button Variant */}
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-4">Secondary Button Variant</h3>
              <div className="border border-gray-200 rounded overflow-hidden">
                <InteractiveTeaserSection
                  lang="de"
                  type="contact"
                  title="📞 Persönliche Beratung"
                  description="Vereinbaren Sie einen unverbindlichen Beratungstermin. Unsere Experten beantworten gerne alle Ihre Fragen zu unseren Behandlungen."
                  buttonText="BERATUNGSTERMIN VEREINBAREN"
                  hideButtonText="FORMULAR SCHLIESSEN"
                  buttonVariant="secondary"
                  gradient={false}
                />
              </div>
            </div>

            <Accordion title="Usage Examples">
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">
                    VIP Subscription Teaser
                  </h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<InteractiveTeaserSection
  lang="de"
  type="vip"
  title="🎉 Exklusiv: Eröffnungsangebot - Bald verfügbar!"
  description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt!"
  buttonText="VIP-LISTE BEITRETEN"
  hideButtonText="FORMULAR AUSBLENDEN"
  buttonVariant="primary"
  gradient={true}
  sourcePath="/behandlungen/botox"
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Contact Form Teaser</h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<InteractiveTeaserSection
  lang="de"
  type="contact"
  title="💬 Haben Sie Fragen oder Interesse?"
  description="Möchten Sie mehr über unsere Behandlungen erfahren?"
  buttonText="KONTAKTFORMULAR ÖFFNEN"
  hideButtonText="FORMULAR AUSBLENDEN"
  buttonVariant="secondary"
  gradient={false}
/>`}
                  </pre>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Custom Styling</h3>
                  <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                    {`<InteractiveTeaserSection
  lang="de"
  type="contact"
  title="Custom Title"
  description="Custom description"
  buttonText="CUSTOM BUTTON"
  hideButtonText="HIDE FORM"
  buttonVariant="primary"
  gradient={true}
  className="custom-class"
  sourcePath="/custom/path"
/>`}
                  </pre>
                </div>
              </div>
            </Accordion>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <h3 className="text-sm font-medium text-blue-800 mb-2">Props Interface</h3>
              <pre className="text-xs text-blue-700 overflow-x-auto">
                {`interface InteractiveTeaserSectionProps {
  lang: Lang;
  type: 'vip' | 'contact';
  title: string;
  description: string;
  buttonText: string;
  hideButtonText: string;
  buttonVariant?: 'primary' | 'secondary';
  gradient?: boolean;
  className?: string;
  sourcePath?: string;
}`}
              </pre>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
              <h3 className="text-sm font-medium text-yellow-800 mb-2">Features</h3>
              <ul className="text-xs text-yellow-700 space-y-1">
                <li>• Expandable/collapsible form sections</li>
                <li>• Two form types: VIP subscription and contact form</li>
                <li>• Gradient and non-gradient background options</li>
                <li>• Primary and secondary button variants</li>
                <li>• Smooth animations for expand/collapse</li>
                <li>• Source path tracking for analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

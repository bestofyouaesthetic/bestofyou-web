import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import FullWidthSection from '@/components/FullWidthSection';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import StructuredData from '@/components/StructuredData';

interface PricingPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: PricingPageProps) {
  await params; // Resolve params but don't use lang in metadata

  return {
    title: 'Preise - Best of You Ästhetik Bonn | Transparente Preise für ästhetische Behandlungen',
    description:
      'Transparente Preise für Botox®, Hyaluron, Biostimulatoren und Anti-Aging Behandlungen in Bonn. Beste Qualität zu fairen Preisen bei Best of You Ästhetik.',
    openGraph: {
      title: 'Preise - Best of You Ästhetik Bonn',
      description:
        'Transparente Preise für ästhetische Behandlungen. Beste Qualität zu fairen Preisen.',
    },
  };
}

interface PricingCategory {
  title: string;
  description: string;
  treatments: {
    name: string;
    price: string;
    description?: string;
  }[];
}

const pricingData: PricingCategory[] = [
  {
    title: 'Botox® Behandlungen',
    description:
      'Professionelle Faltenbehandlung mit Botox® für natürliche, strahlende Ergebnisse',
    treatments: [
      { name: 'Stirnfalten', price: 'ab 120 €' },
      { name: 'Zornesfalte', price: 'ab 120 €' },
      { name: 'Krähenfüße', price: 'ab 120 €' },
      { name: 'Augenbrauenlifting', price: 'ab 150 €' },
      { name: 'Mundwinkel anheben', price: 'ab 120 €' },
      { name: 'Nasenspitze anheben', price: 'ab 120 €' },
      { name: 'Bunny Lines', price: 'ab 120 €' },
      { name: 'Lip Flip', price: 'ab 120 €' },
      { name: 'Micro-Botox®', price: 'ab 150 €' },
      { name: 'Migräne Behandlung', price: 'ab 280 €' },
      { name: 'Zähneknirschen Behandlung', price: 'ab 250 €' },
      { name: 'Gesichtsverschmälerung', price: 'ab 250 €' },
      { name: 'Gummy Smile', price: 'ab 120 €' },
      { name: 'Schwitzen Behandlung', price: 'ab 350 €' },
    ],
  },
  {
    title: 'Hyaluron Behandlungen',
    description: 'Volumengebung und Konturierung mit hochwertiger Hyaluronsäure',
    treatments: [
      { name: 'Lippenvergrößerung', price: 'ab 180 €' },
      { name: 'Russian Lipps', price: 'ab 200 €' },
      { name: 'Nasolabialfalten', price: 'ab 180 €' },
      { name: 'Marionettenfalten', price: 'ab 180 €' },
      { name: 'Augenringe/Tränenrinne', price: 'ab 200 €' },
      { name: 'Wangenvolumen', price: 'ab 220 €' },
      { name: 'Hyaluronidase', price: 'ab 150 €' },
      { name: 'Jawline Contouring', price: 'ab 250 €' },
      { name: 'Kinnaufbau', price: 'ab 200 €' },
      { name: 'Mundfalten/Raucherfalten', price: 'ab 180 €' },
      { name: 'Nasenkorrektur', price: 'ab 300 €' },
      { name: 'V-Lift – Facelifting ohne OP', price: 'ab 400 €' },
    ],
  },
  {
    title: 'Biostimulatoren & Skinbooster',
    description: 'Natürliche Hautverjüngung durch körpereigene Prozesse',
    treatments: [
      { name: 'Polynukleotide', price: 'ab 200 €' },
      { name: 'Profhilo®', price: 'ab 250 €' },
      { name: 'PRP-Behandlung', price: 'ab 280 €' },
      { name: 'Radiesse®', price: 'ab 300 €' },
      { name: 'Sculptra®', price: 'ab 350 €' },
      { name: 'Skinbooster', price: 'ab 200 €' },
    ],
  },
  {
    title: 'Anti-Aging Behandlungen',
    description: 'Ganzheitliche Anti-Aging-Behandlungen für jugendliche, strahlende Haut',
    treatments: [
      { name: 'Dekolletéverjüngung', price: 'ab 250 €' },
      { name: 'Fadenlifting', price: 'ab 400 €' },
      { name: 'Halsstraffung', price: 'ab 300 €' },
      { name: 'Handverjüngung', price: 'ab 250 €' },
      { name: 'Mesotherapie', price: 'ab 200 €' },
      { name: 'PRP-Behandlung (Anti-Aging)', price: 'ab 280 €' },
      { name: 'Sonnengeschädigte Haut', price: 'ab 200 €' },
    ],
  },
  {
    title: 'Bodyshaping',
    description: 'Gezielte Körperformung ohne Operation für eine definierte, natürliche Silhouette',
    treatments: [
      { name: 'Abnehmespritze', price: 'ab 250 €' },
      { name: 'Lipolyse (Fett-weg-Spritze)', price: 'ab 300 €' },
      { name: 'Sculptra® Body', price: 'ab 400 €' },
    ],
  },
];

function PricingTable({ category }: { category: PricingCategory }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
        <p className="text-gray-600 text-sm mt-1">{category.description}</p>
      </div>
      <div className="divide-y divide-gray-200">
        {category.treatments.map((treatment, index) => (
          <div
            key={index}
            className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
          >
            <div>
              <h4 className="font-medium text-gray-900">{treatment.name}</h4>
              {treatment.description && (
                <p className="text-sm text-gray-600 mt-1">{treatment.description}</p>
              )}
            </div>
            <div className="text-right">
              <span className="text-lg font-semibold text-[#c7a97c]">{treatment.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function PricingPage({ params }: PricingPageProps) {
  await params; // Resolve params but don't use lang in this component

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <GenericHeader
        topText="PREISE"
        mainTitle="Transparente Preise - Beste Qualität zu fairen Preisen"
      />

      {/* Introduction Section */}
      <FullWidthSection>
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Warum transparente Preise?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Bei Best of You Ästhetik setzen wir auf Transparenz und faire Preise. Unsere
              erfahrenen Ärzte bieten höchste Qualität zu unschlagbaren Preisen. Alle Preise
              verstehen sich als &ldquo;ab&rdquo; Preise - in einem persönlichen Beratungsgespräch
              erstellen wir Ihnen gerne ein individuelles, maßgeschneidertes Angebot.
            </p>
            <div className="bg-[#c7a97c] bg-opacity-10 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">💡 Unser Versprechen</h3>
              <p className="text-gray-700">
                <strong>Keine versteckten Kosten</strong> - Alle Preise sind transparent und
                verständlich. Ihre Beratung und Nachsorge sind bereits inklusive.
              </p>
            </div>
          </div>
        </div>
      </FullWidthSection>

      {/* Pricing Tables */}
      <FullWidthSection>
        <div className="space-y-8">
          {pricingData.map((category, index) => (
            <PricingTable key={index} category={category} />
          ))}
        </div>
      </FullWidthSection>

      {/* Call to Action */}
      <FullWidthSection>
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Bereit für Ihr persönliches Angebot?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Jede Behandlung ist individuell. Vereinbaren Sie gerne einen Beratungstermin für ein
            maßgeschneidertes Angebot und eine unverbindliche Beratung.
          </p>
          <BookAppointmentButton className="inline-flex" />
        </div>
      </FullWidthSection>

      {/* Additional Information */}
      <FullWidthSection>
        <div className="bg-white rounded-lg p-8 shadow-sm">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Was ist in den Preisen enthalten?
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center">
                  <span className="text-[#c7a97c] mr-2">✓</span>
                  Ausführliche Beratung und Aufklärung
                </li>
                <li className="flex items-center">
                  <span className="text-[#c7a97c] mr-2">✓</span>
                  Professionelle Behandlung durch approbierte Ärzte
                </li>
                <li className="flex items-center">
                  <span className="text-[#c7a97c] mr-2">✓</span>
                  Hochwertige Materialien und Produkte
                </li>
                <li className="flex items-center">
                  <span className="text-[#c7a97c] mr-2">✓</span>
                  Nachsorge und Kontrolltermine
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Häufig gestellte Fragen</h3>
              <div className="space-y-4 text-gray-600">
                <div>
                  <strong className="text-gray-800">Warum &ldquo;ab&rdquo; Preise?</strong>
                  <p className="text-sm mt-1">
                    Jede Behandlung ist individuell. Die tatsächlichen Kosten hängen von Ihren
                    persönlichen Bedürfnissen und dem verwendeten Material ab.
                  </p>
                </div>
                <div>
                  <strong className="text-gray-800">Ist eine Beratung kostenpflichtig?</strong>
                  <p className="text-sm mt-1">
                    Die Beratung ist kostenlos und unverbindlich. Wir informieren Sie gerne über
                    alle Behandlungsmöglichkeiten.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FullWidthSection>
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

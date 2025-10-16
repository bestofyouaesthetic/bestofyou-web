import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import FullWidthSection from '@/components/FullWidthSection';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import StructuredData from '@/components/StructuredData';
import PricingAccordion from '@/components/PricingAccordion';
import { pricingData } from '@/data/pricing';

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
              erstellen wir Ihnen gerne ein individuelles, maßgeschneidertes Angebot. Unsere Preise
              werden gemäß GÖZ angesetzt.
            </p>
          </div>
        </div>
      </FullWidthSection>

      {/* Pricing Tables */}
      <FullWidthSection>
        <PricingAccordion categories={pricingData} />
      </FullWidthSection>

      {/* Quality Statement and Package Info */}
      <FullWidthSection>
        <div className="bg-[#c7a97c] bg-opacity-10 rounded-lg p-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed mb-4 text-center">
              Unsere Preise spiegeln den Anspruch an höchste Qualität, Sicherheit und persönliche
              Betreuung wider. Alle Behandlungen erfolgen durch approbierte Ärzt:innen mit
              langjähriger Erfahrung und mit zertifizierten Premium-Produkten.
            </p>
            <p className="text-gray-700 leading-relaxed text-center">
              💡 Bei Kombinationsbehandlungen oder mehreren Zonen bieten wir vergünstigte
              Paketpreise oder Rabatte – individuell abgestimmt auf Ihre Wünsche.
            </p>
          </div>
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
                    Beratungen im Rahmen der Behandlung sind kostenfrei. Für eine Beratung ohne
                    Behandlung entstehen Kosten je nach Beratungsaufwand zwischen 30-50 Euro, diese
                    können dann auch später von den Behandlungskosten abgezogen werden.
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

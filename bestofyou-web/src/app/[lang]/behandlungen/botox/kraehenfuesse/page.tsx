import React from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FAQSection from '@/components/FAQSection';
import AnimatedSection from '@/components/AnimatedSection';
import { IconType } from '@/util/icons';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function kraehenfuessePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        image={{
          src: '/webp-gen/kraehenfuesse_1.webp',
          alt: 'Krähenfüße unterspritzen mit Botox®',
        }}
        categoryBadge="botox"
        title={<>Krähenfüße unterspritzen mit Botox®</>}
        description="Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck in Bonn"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=kraehenfuesse`,
          text: 'Termin vereinbaren',
          icon: 'CALENDAR' as IconType,
        }}
      />

      {/* Treatment Overview & How It Works */}
      <AnimatedSection animation="bounceDown" delay={0}>
        <FlexibleTwoColumnLayout
          leftContent={
            <TextSection
              title="Was sind Krähenfüße?"
              text="Krähenfüße sind feine Fältchen, die sich von den äußeren Augenwinkeln ausstrahlen. Sie entstehen durch die wiederholte Aktivität der Augenmuskulatur beim Lachen, Zusammenkneifen der Augen oder bei starker Sonneneinstrahlung. Mit zunehmendem Alter verlieren die Muskeln ihre Elastizität und die Haut bildet dauerhafte Falten. Eine gezielte Botox®-Behandlung entspannt die Muskulatur und reduziert so die Bildung neuer Krähenfüße."
            />
          }
          rightContent={
            <TextSection
              title="Wie funktioniert die Botox®-Behandlung bei Krähenfüßen?"
              text="Bei der Krähenfüße-Behandlung mit Botox® wird das Präparat gezielt in die Muskulatur um die Augen injiziert. Das Botulinumtoxin blockiert die Nervenimpulse zu den Muskeln, wodurch diese entspannt werden. Die Behandlung erfolgt mit sehr feinen Nadeln und ist nahezu schmerzfrei. Besonders wichtig ist hier die präzise Dosierung, um ein natürliches Lächeln zu erhalten. Nach 3-7 Tagen werden erste Ergebnisse sichtbar, die volle Wirkung entfaltet sich nach etwa 2 Wochen."
            />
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
          <TreatmentCategoryShortInfo
            data={{
              anwendungsgebiete: 'Krähenfüße, Lachfalten, Augenwinkelfalten, Frischer Blick',
              behandlungsdauer: '10-15 Minuten',
              betäubung: 'Kühlung oder Oberflächenanästhesie möglich',
              nachsorge: '4 Stunden nicht hinlegen, 24 Stunden kein Sport, kein Massieren',
              gesellschaftsfähigkeit: 'Sofort, erste Ergebnisse nach 3-7 Tagen',
              kosten: 'ab 160€',
            }}
          />
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection animation="bounceDown" delay={400}>
        <div className="container-content-y-8 bg-gray-50">
          <TextSection
            title="Vorteile der Botox® Krähenfüße-Behandlung"
            text="Die Botox®-Behandlung bei Krähenfüßen bietet zahlreiche Vorteile: Sie ist minimal-invasiv, nahezu schmerzfrei und erfordert keine Ausfallzeit. Die Behandlung ist sehr präzise und zielgerichtet, sodass nur die gewünschten Muskeln entspannt werden, während das natürliche Lächeln erhalten bleibt. Die Ergebnisse sind natürlich und harmonisch, ohne das typische 'gefrorene' Aussehen. Die Behandlung verhindert auch die Bildung neuer Falten. Die Wirkung hält 3-6 Monate an und kann bei Bedarf wiederholt werden."
          />
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection animation="bounceDown" delay={600}>
        <div className="container-content-y-8 bg-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-light text-gray-800 mb-4">
              Häufige Fragen zur Krähenfüße-Behandlung
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Antworten auf die wichtigsten Fragen rund um Ihre Botox®-Behandlung
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FAQSection
              items={[
                {
                  title: 'Wie lange hält die Wirkung an?',
                  content:
                    'Die Wirkung von Botox® bei Krähenfüßen hält in der Regel 3-6 Monate an. Die Augenpartie ist sehr beweglich, daher kann die Wirkung hier etwas kürzer sein als bei anderen Bereichen. Individuelle Faktoren wie Stoffwechsel und Muskelstärke beeinflussen die Dauer.',
                },
                {
                  title: 'Ist die Behandlung schmerzhaft?',
                  content:
                    'Die Behandlung ist nahezu schmerzfrei. Wir verwenden sehr feine Nadeln und können bei Bedarf eine Kühlung oder Oberflächenanästhesie anwenden. Die meisten Patienten empfinden nur ein leichtes Stechen.',
                },
                {
                  title: 'Bleibt mein Lächeln natürlich?',
                  content:
                    'Ja, bei korrekter Dosierung bleibt Ihr Lächeln völlig natürlich. Wir arbeiten sehr präzise und verwenden nur die notwendige Menge, um die Krähenfüße zu reduzieren, ohne die natürliche Mimik zu beeinträchtigen.',
                },
                {
                  title: 'Wann sind die ersten Ergebnisse sichtbar?',
                  content:
                    'Die ersten Effekte zeigen sich bereits nach 3-7 Tagen. Die volle Wirkung entfaltet sich nach etwa 2 Wochen. Es ist wichtig, nach der Behandlung geduldig zu sein und die Muskulatur nicht zu stark zu beanspruchen.',
                },
                {
                  title: 'Gibt es Nebenwirkungen?',
                  content:
                    'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse an der Einstichstelle, die jedoch schnell abklingen. In seltenen Fällen kann es zu temporären Kopfschmerzen kommen. Bei der Augenpartie ist besondere Vorsicht geboten - wir beraten Sie ausführlich über alle möglichen Risiken.',
                },
                {
                  title: 'Kann ich nach der Behandlung normal arbeiten?',
                  content:
                    'Ja, Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen. Wir empfehlen jedoch, sich 4 Stunden nach der Behandlung nicht hinzulegen und 24 Stunden lang auf Sport zu verzichten.',
                },
              ]}
            />
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection animation="bounceDown" delay={800}>
        <div className="container-content-y-8 bg-gray-50">
          <div className="text-center">
            <h2 className="text-3xl font-serif font-light text-gray-800 mb-6">
              Bereit für Ihre Krähenfüße-Behandlung?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte
              beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für
              einen frischen, jugendlichen Blick.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/${lang}/kontakt?treatment=kraehenfuesse`}
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors duration-200"
              >
                Termin vereinbaren
              </a>
              <a
                href={`/${lang}/behandlungen/botox`}
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                Weitere Botox®-Behandlungen
              </a>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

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

export default async function lippenaufspritzenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        image={{
          src: '/webp-gen/downloaded/lippenaufspritzen_2.webp',
          alt: 'Lippen aufspritzen mit Hyaluron',
        }}
        categoryBadge="hyaluron"
        title={<>Lippen aufspritzen mit Hyaluron</>}
        description="Natürlicher Lippenaufbau für vollere, definierte Lippen in Bonn"
        bgColor="bg-gray-50"
        cta={{
          href: `/${lang}/kontakt?treatment=lippenaufspritzen`,
          text: 'Termin vereinbaren',
          icon: 'CALENDAR' as IconType,
        }}
      />

      {/* Treatment Overview & How It Works */}
      <AnimatedSection animation="bounceDown" delay={0}>
        <FlexibleTwoColumnLayout
          leftContent={
            <TextSection
              title="Was ist Hyaluron Lippenaufbau?"
              text="Hyaluron ist eine natürliche Substanz, die bereits in unserem Körper vorkommt und für die Feuchtigkeit und Elastizität der Haut verantwortlich ist. Beim Lippenaufbau wird hochwertiges Hyaluronsäure-Gel gezielt in die Lippen injiziert, um Volumen zu schaffen und die Form zu definieren. Das Ergebnis sind natürlich aussehende, vollere Lippen, die perfekt zu Ihrem Gesicht passen."
            />
          }
          rightContent={
            <TextSection
              title="Wie funktioniert der Hyaluron Lippenaufbau?"
              text="Bei der Hyaluron-Behandlung werden sehr feine Nadeln verwendet, um das Hyaluronsäure-Gel präzise in die gewünschten Bereiche der Lippen zu injizieren. Der Arzt arbeitet schrittweise und formt die Lippen nach Ihren Wünschen. Das Hyaluron bindet Wasser und sorgt für sofortiges Volumen. Die Behandlung erfolgt unter lokaler Betäubung und ist nahezu schmerzfrei. Das Ergebnis ist sofort sichtbar und wird in den ersten Tagen noch harmonischer."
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
              anwendungsgebiete: 'Lippenaufbau, Volumenvergrößerung, Lippenformung, Lippenkontur',
              behandlungsdauer: '20-30 Minuten',
              betäubung: 'Lokalanästhesie oder Oberflächenanästhesie',
              nachsorge: 'Kühlen, keine Hitze, kein Massieren, Lippenpflege',
              gesellschaftsfähigkeit: 'Sofort, optimale Ergebnisse nach 1-2 Wochen',
              kosten: 'ab 280€',
            }}
          />
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection animation="bounceDown" delay={400}>
        <div className="container-content-y-8 bg-gray-50">
          <TextSection
            title="Vorteile des Hyaluron Lippenaufbaus"
            text="Der Hyaluron Lippenaufbau bietet zahlreiche Vorteile: Das Ergebnis ist sofort sichtbar und natürlich aussehend. Hyaluron ist biokompatibel und wird vom Körper abgebaut, wodurch es sehr sicher ist. Die Behandlung ist reversibel und kann bei Bedarf korrigiert werden. Das Hyaluron sorgt nicht nur für Volumen, sondern auch für mehr Feuchtigkeit und Geschmeidigkeit der Lippen. Die Wirkung hält 6-12 Monate an und kann bei Bedarf aufgefrischt werden."
          />
        </div>
      </AnimatedSection>

      {/* FAQ Section */}
      <AnimatedSection animation="bounceDown" delay={600}>
        <div className="container-content-y-8 bg-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-light text-gray-800 mb-4">
              Häufige Fragen zum Lippenaufbau
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Antworten auf die wichtigsten Fragen rund um Ihre Hyaluron-Behandlung
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FAQSection
              items={[
                {
                  title: 'Wie lange hält das Ergebnis an?',
                  content:
                    'Die Wirkung von Hyaluron in den Lippen hält in der Regel 6-12 Monate an. Die genaue Dauer hängt von verschiedenen Faktoren ab, wie Stoffwechsel, Lebensstil und der verwendeten Hyaluronsäure-Qualität.',
                },
                {
                  title: 'Ist die Behandlung schmerzhaft?',
                  content:
                    'Die Behandlung ist nahezu schmerzfrei. Wir verwenden eine lokale Betäubung oder Oberflächenanästhesie, sodass Sie während der Behandlung maximal ein leichtes Druckgefühl verspüren.',
                },
                {
                  title: 'Wie lange dauert die Heilung?',
                  content:
                    'Die Heilung ist sehr schnell. Leichte Schwellungen und Rötungen klingen innerhalb von 24-48 Stunden ab. Das finale Ergebnis ist nach 1-2 Wochen erreicht. Sie können sofort nach der Behandlung wieder Ihren normalen Tätigkeiten nachgehen.',
                },
                {
                  title: 'Kann das Ergebnis korrigiert werden?',
                  content:
                    'Ja, Hyaluron ist reversibel. Falls Sie mit dem Ergebnis nicht zufrieden sind, kann das Hyaluron mit einem speziellen Enzym (Hyaluronidase) aufgelöst werden. Dies ist jedoch sehr selten notwendig.',
                },
                {
                  title: 'Gibt es Risiken oder Nebenwirkungen?',
                  content:
                    'Mögliche Nebenwirkungen sind leichte Schwellungen, Rötungen oder Blutergüsse, die jedoch schnell abklingen. In seltenen Fällen können allergische Reaktionen auftreten. Wir verwenden nur hochwertige, zertifizierte Hyaluronsäure-Produkte.',
                },
                {
                  title: 'Wie viel Volumen ist möglich?',
                  content:
                    'Die Menge des Hyalurons wird individuell an Ihre Lippen und Wünsche angepasst. Wir empfehlen eine natürliche, schrittweise Vergrößerung für das beste Ergebnis. Extreme Vergrößerungen werden vermieden, um ein natürliches Aussehen zu gewährleisten.',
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
              Bereit für Ihren Lippenaufbau?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Vereinbaren Sie jetzt Ihren unverbindlichen Beratungstermin. Unsere erfahrenen Ärzte
              beraten Sie individuell und erstellen ein maßgeschneidertes Behandlungskonzept für
              natürlich schöne Lippen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/${lang}/kontakt?treatment=lippenaufspritzen`}
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors duration-200"
              >
                Termin vereinbaren
              </a>
              <a
                href={`/${lang}/behandlungen/hyaluron`}
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                Weitere Hyaluron-Behandlungen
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

import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import GenericTwoColumnSection from '@/components/GenericTwoColumnSection';

interface TreatmentsPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader topText="BEST OF YOU" mainTitle="Schönheitsbehandlungen in Bonn" />

      {/* Faltenbehandlungen Section */}
      <GenericTwoColumnSection
        image={{
          src: '/faltenbehandlung.webp',
          alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
        }}
        imagePosition="right"
        title="Faltenbehandlungen"
        description="Unsere Haut durchläuft im Laufe des Lebens natürliche Veränderungen. Mit zunehmendem Alter entstehen Falten durch Gesichtsmimik, nachlassende Hautfeuchtigkeit oder äußere Umwelteinflüsse. Bei Best of You Ästhetik behandeln wir Zornesfalten, Krähenfüße, Stirnfalten und Augenringe mit modernsten Methoden. Wir bieten Ihnen umfassende Lösungen, um Ihre Gesichtshaut und das Dekolleté wieder straff und jugendlich wirken zu lassen."
        button={{
          text: 'FALTENBEHANDLUNGEN',
          href: `/${lang}/behandlungen/anti-aging`,
        }}
      />

      {/* Gesichtsbehandlungen Section */}
      <GenericTwoColumnSection
        image={{
          src: '/faltenbehandlung.webp',
          alt: 'Professional aesthetic treatment consultation',
        }}
        imagePosition="left"
        title="Gesichtsbehandlungen"
        description="Der erste Eindruck ist entscheidend. Unser Gesicht ist oft der erste Blickfang für andere Menschen. Ein harmonisches Gesicht mit definierten Konturen, natürlich geformten Lippen und ausgewogenen Proportionen entspricht dem heutigen Schönheitsideal. Viele Menschen empfinden jedoch bestimmte Gesichtsmerkmale als störend. Bereits kleine, gezielte Behandlungen können zu einem völlig neuen Selbstvertrauen und Wohlbefinden führen."
        button={{
          text: 'GESICHTSBEHANDLUNGEN',
          href: `/${lang}/behandlungen/hyaluron`,
        }}
      />

      {/* Körperbehandlungen Section */}
      <GenericTwoColumnSection
        image={{
          src: '/kontakt_beratung.webp',
          alt: 'Body contouring and aesthetic treatments',
        }}
        imagePosition="right"
        title="Körperbehandlungen"
        description="Jeder kennt Problemzonen am Körper. Kleine Fettansammlungen und nachlassende Hautspannung können zu einer emotionalen Belastung werden, wenn Betroffene sich nicht mehr wohl in ihrer Haut fühlen und an Selbstvertrauen verlieren. Besonders belastend kann auch übermäßiges Schwitzen sein – unangenehme Gerüche und durchgeschwitzte Kleidung führen oft zu sozialem Rückzug. Bei Best of You Ästhetik eliminieren wir mit der Fett-weg-Spritze Ihre Problemzonen und behandeln überaktive Schweißdrüsen mit Botox® – für ein völlig neues Körpergefühl und mehr Lebensqualität."
        button={{
          text: 'KÖRPERBEHANDLUNGEN',
          href: `/${lang}/behandlungen/bodyshaping`,
        }}
      />

      {/* Beratung Section */}
      <GenericTwoColumnSection
        image={{
          src: '/kontakt_beratung.webp',
          alt: 'Persönliche Beratung für Schönheitsbehandlungen mit unseren Experten',
        }}
        imagePosition="left"
        title="Beratung"
        description="Sie interessieren sich für eine unserer Behandlungen? Unsere erfahrenen Fachärzte nehmen sich gerne Zeit für Ihre persönlichen Anliegen und beantworten alle Fragen zu unseren Behandlungsmöglichkeiten. Ihre Zufriedenheit steht für uns an oberster Stelle, weshalb unsere Spezialisten individuell auf Ihre Wünsche und Bedürfnisse eingehen. Vereinbaren Sie noch heute einen Beratungstermin in unserer Praxis – wir freuen uns darauf, Sie kennenzulernen und gemeinsam den besten Weg für Sie zu finden."
        button={{
          text: 'BERATUNG ANFRAGEN',
          href: `/${lang}/kontakt?source=behandlungen`,
        }}
      />
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

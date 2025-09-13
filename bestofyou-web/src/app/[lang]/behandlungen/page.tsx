import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import GenericTwoColumnSection from '@/components/GenericTwoColumnSection';
import AnimatedSection from '@/components/AnimatedSection';

interface TreatmentsPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  return (
    <>
      <AnimatedSection animation="fadeInUp" delay={200}>
        <GenericHeader topText="BEST OF YOU" mainTitle="Schönheitsbehandlungen in Bonn" />
      </AnimatedSection>

      {/* First Section */}
      <AnimatedSection animation="fadeInUp" delay={400}>
        <GenericTwoColumnSection
          image={{
            src: '/faltenbehandlung.webp',
            alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
          }}
          imagePosition="right"
          title="Hautverjüngung und Faltenreduktion"
          description="Mit der Zeit zeigen sich Spuren der Zeit auf der Haut durch mimische Bewegungen, Feuchtigkeitsverlust und externe Einflüsse. Wir widmen uns gezielt verschiedenen Faltenarten wie Stirnfalten, Zornesfalten und Krähenfüßen sowie dunklen Augenringen. Entdecken Sie unsere vielfältigen Möglichkeiten, Ihre Gesichtshaut und das Dekolleté wieder straff und revitalisiert wirken zu lassen."
          button={{
            text: 'ALLE FALTENBEHANDLUNGEN',
            href: `/${lang}/behandlungen/anti-aging`,
          }}
        />
      </AnimatedSection>

      {/* Second Section */}
      <AnimatedSection animation="fadeInUp" delay={600}>
        <GenericTwoColumnSection
          image={{
            src: '/faltenbehandlung.webp',
            alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
          }}
          imagePosition="left"
          title="Professionelle Anti-Aging Therapien"
          description="Innovative Behandlungsansätze für eine natürliche Hauterneuerung und deutliche Verbesserung der Hautqualität. Unsere spezialisierten Fachärzte entwickeln individuelle Konzepte für leuchtende, verjüngte Haut. Lernen Sie unsere ganzheitlichen Anti-Aging-Behandlungskonzepte kennen, die perfekt auf Ihre persönlichen Anforderungen abgestimmt werden."
          button={{
            text: 'MEHR ERFAHREN',
            href: `/${lang}/behandlungen/anti-aging`,
          }}
        />
      </AnimatedSection>
      {/* Third Section */}
      <AnimatedSection animation="fadeInUp" delay={800}>
        <GenericTwoColumnSection
          image={{
            src: '/kontakt_beratung.webp',
            alt: 'Persönliche Beratung für Schönheitsbehandlungen mit unseren Experten',
          }}
          imagePosition="left"
          title="Persönliche Beratung bei unseren Fachärzten"
          description="Interessiert an einer unserer Behandlungen? Wir nehmen uns gerne Zeit für Ihre individuellen Anliegen und klären alle Fragen zu unseren Behandlungsmöglichkeiten. Ihre vollste Zufriedenheit ist unser höchstes Ziel, weshalb unsere Spezialisten detailliert auf Ihre Bedürfnisse und Wünsche eingehen. Vereinbaren Sie noch heute einen Termin in unserer Praxis - wir freuen uns darauf, Sie kennenzulernen."
          button={{
            text: 'BERATUNGS-FORMULAR',
            href: `/${lang}/kontakt?source=behandlungen`,
          }}
        />
      </AnimatedSection>
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

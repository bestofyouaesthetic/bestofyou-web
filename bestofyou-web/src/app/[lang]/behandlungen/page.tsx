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
  await params; // Await params but don't destructure unused lang

  return (
    <div>
      <GenericHeader topText="BEST OF YOU" mainTitle="Schönheitsbehandlungen in Bonn" />

      {/* Example Two-Column Section */}
      <GenericTwoColumnSection
        image={{
          src: '/faltenbehandlung.webp',
          alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
        }}
        imagePosition="right"
        title="Faltenbehandlungen"
        description="Die Haut verändert sich im Laufe der Zeit durch Muskelbewegungen, altersbedingten Feuchtigkeitsverlust oder Umwelteinflüsse. Wir behandeln verschiedene Arten von Falten wie Zornesfalten, Krähenfüße und Stirnfalten sowie dunkle Augenringe und bieten zahlreiche Möglichkeiten, die Haut im Gesicht und Dekolleté wieder fest und frisch erscheinen zu lassen."
        button={{
          text: 'ALLE FALTENBEHANDLUNGEN',
          href: '/de/behandlungen/anti-aging',
        }}
      />

      {/* Second Section - Image on Right */}
      <GenericTwoColumnSection
        image={{
          src: '/faltenbehandlung.webp',
          alt: 'Woman with closed eyes and gentle smile, representing beauty and skincare',
        }}
        imagePosition="left"
        title="Anti-Aging Behandlungen"
        description="Moderne Behandlungsmethoden für natürliche Verjüngung und Hautverbesserung. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für strahlende, jugendliche Haut. Entdecken Sie unsere umfassenden Anti-Aging-Protokolle, die auf Ihre individuellen Bedürfnisse zugeschnitten sind."
        button={{
          text: 'MEHR ERFAHREN',
          href: '/de/behandlungen/anti-aging',
        }}
      />
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}

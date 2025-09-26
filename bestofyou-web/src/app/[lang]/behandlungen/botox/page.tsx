'use client';

import React, { useState, useEffect } from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import StructuredData from '@/components/StructuredData';
import ImageUploadModal from '@/components/ImageUploadModal';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function BotoxPage({ params }: BotoxPageProps) {
  const [lang, setLang] = useState<Lang>('de');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [heroImageUrl, setHeroImageUrl] = useState(
    'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp'
  );

  // Resolve params and check authentication
  useEffect(() => {
    const resolveParams = async () => {
      const resolvedParams = await params;
      setLang(resolvedParams.lang);
    };
    resolveParams();

    // Check URL for valid UUID on page load
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');

    if (uuid === VALID_UUID) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, [params]);

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleUploadSuccess = (newImageUrl: string) => {
    setHeroImageUrl(newImageUrl);
    setShowUploadModal(false);
  };

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <HeroSection
        image={{
          src: heroImageUrl,
          alt: 'Botox® Behandlungen in Bonn - Best of You Ästhetik',
        }}
        category="Botox ®"
        title={<>Botox® Behandlungen in Bonn</>}
        description="Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung. Jetzt Termin vereinbaren!"
        showUploadButton={isAuthenticated}
        onUploadClick={handleUploadClick}
      />

      <TextSection text="Botox® ist eine der beliebtesten und sichersten Behandlungen in der ästhetischen Medizin. Bei Best of You Ästhetik in Bonn bieten wir professionelle Botox® Behandlungen für Stirnfalten, Krähenfüße, Zornesfalten und weitere Anwendungen. Unsere erfahrenen Ärzte verwenden nur hochwertige Präparate und sorgen für natürliche, harmonische Ergebnisse. Jede Behandlung wird individuell auf Ihre Bedürfnisse abgestimmt." />

      <InteractiveTeaserSection
        lang={lang}
        type="vip"
        title="🎉 Exklusiv: Eröffnungsangebot - Bald verfügbar!"
        description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der voraussichtlichen Eröffnung unserer Praxis."
        buttonText="VIP-LISTE BEITRETEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="primary"
        gradient={true}
        sourcePath="/behandlungen/botox"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere Botox®-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="KONTAKTFORMULAR ÖFFNEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="secondary"
        gradient={false}
      />

      {/* Image Upload Modal */}
      <ImageUploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUploadSuccess={handleUploadSuccess}
        targetUrl="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp"
        treatmentKey="botox"
        category="botox"
      />
    </>
  );
}

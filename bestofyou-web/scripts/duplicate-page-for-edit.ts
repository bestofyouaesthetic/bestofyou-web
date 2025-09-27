#!/usr/bin/env tsx

import fs from 'fs';
import path from 'path';

interface DuplicatePageOptions {
  sourcePath: string;
  targetPath: string;
  pageName: string;
  treatmentType: string;
}

/**
 * Duplicates a page into an editable client version
 * Creates a static server component and an editable client component
 */
function duplicatePageForEdit({
  sourcePath,
  targetPath,
  pageName,
  treatmentType,
}: DuplicatePageOptions) {
  const sourceFile = path.join(process.cwd(), sourcePath);
  const targetFile = path.join(process.cwd(), targetPath);

  // Ensure target directory exists
  const targetDir = path.dirname(targetFile);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Read source file
  let sourceContent = fs.readFileSync(sourceFile, 'utf-8');

  // Extract metadata from source content
  const titleMatch = sourceContent.match(/title=\{<>([^<]+)<\/>\}/);
  const descriptionMatch = sourceContent.match(/description="([^"]+)"/);
  const imageUrlMatch = sourceContent.match(/src: '([^']+)'/);

  const title = titleMatch
    ? titleMatch[1]
    : `${treatmentType} Behandlungen in Bonn - Best of You Ästhetik`;
  const description = descriptionMatch
    ? descriptionMatch[1]
    : `Professionelle ${treatmentType} Behandlungen in Bonn bei Best of You Ästhetik.`;
  const imageUrl = imageUrlMatch
    ? imageUrlMatch[1]
    : `https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/${treatmentType.toLowerCase()}/${treatmentType.toLowerCase()}.webp`;

  // Create static version (remove all client-side code)
  const staticContent = `import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import StructuredData from '@/components/StructuredData';

interface ${pageName}PageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: ${pageName}PageProps) {
  const { lang } = await params;
  
  return {
    title: '${title}',
    description: '${description}',
    openGraph: {
      title: '${title}',
      description: '${description}',
      images: ['${imageUrl}'],
    },
  };
}

export default async function ${pageName}Page({ params }: ${pageName}PageProps) {
  const { lang } = await params;
  const heroImageUrl = '${imageUrl}';

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <HeroSection
        image={{
          src: heroImageUrl,
          alt: '${title}',
        }}
        category="${treatmentType}"
        title={<>${title}</>}
        description="${description}"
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
        sourcePath="/behandlungen/${treatmentType.toLowerCase()}"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere ${treatmentType}-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="KONTAKTFORMULAR ÖFFNEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="secondary"
        gradient={false}
      />
    </>
  );
}`;

  // Create editable version
  const editableContent = `'use client';

import React, { useState, useEffect } from 'react';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import ImageUploadModal from '@/components/ImageUploadModal';

interface ${pageName}EditPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function ${pageName}EditPage({ params }: ${pageName}EditPageProps) {
  const [lang, setLang] = useState<Lang>('de');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [heroImageUrl, setHeroImageUrl] = useState('${imageUrl}');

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
      {/* Edit pages should not be indexed by search engines */}
      <head>
        <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
      </head>

      <HeroSection
        image={{
          src: heroImageUrl,
          alt: '${title}',
        }}
        category="${treatmentType}"
        title={<>${title}</>}
        description="${description}"
        editMode={isAuthenticated}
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
        sourcePath="/behandlungen/${treatmentType.toLowerCase()}"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere ${treatmentType}-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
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
        targetUrl="${imageUrl}"
      />
    </>
  );
}`;

  // Write both versions
  fs.writeFileSync(sourceFile, staticContent);
  fs.writeFileSync(targetFile, editableContent);

  console.log(`✅ Duplicated ${sourcePath} -> ${targetPath}`);
  console.log(`📝 Static version: ${sourcePath}`);
  console.log(`✏️  Editable version: ${targetPath}`);
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length < 4) {
    console.log(
      'Usage: tsx duplicate-page-for-edit.ts <sourcePath> <targetPath> <pageName> <treatmentType>'
    );
    console.log(
      'Example: tsx duplicate-page-for-edit.ts "src/app/[lang]/behandlungen/botox/page.tsx" "src/app/[lang]/behandlungen/botox/edit/page.tsx" Botox "Botox"'
    );
    process.exit(1);
  }

  const [sourcePath, targetPath, pageName, treatmentType] = args;

  duplicatePageForEdit({ sourcePath, targetPath, pageName, treatmentType });
}

export { duplicatePageForEdit };

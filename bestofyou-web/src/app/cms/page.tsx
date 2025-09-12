'use client';

import React, { useState, useRef, useEffect } from 'react';
import { menuConfig, menuLabels, type MenuKey, getPrompt, promptsConfig } from '@/config/menu';

// Path Explorer Component
interface PathNode {
  key: string;
  label: string;
  path: string;
  children?: PathNode[];
  isCategory?: boolean;
}

const PathExplorer: React.FC<{ onPathSelect: (path: string, isCategory: boolean) => void }> = ({
  onPathSelect,
}) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['/', '/behandlungen']));

  const toggleNode = (nodeKey: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeKey)) {
      newExpanded.delete(nodeKey);
    } else {
      newExpanded.add(nodeKey);
    }
    setExpandedNodes(newExpanded);
  };

  const buildPathTree = (): PathNode[] => {
    const root: PathNode = {
      key: '/',
      label: 'Home',
      path: '/',
      children: [
        {
          key: '/behandlungen',
          label: 'Behandlungen',
          path: '/behandlungen',
          isCategory: true,
          children: menuConfig.map(category => ({
            key: `/behandlungen/${category.titleKey}`,
            label: menuLabels[category.titleKey],
            path: `/behandlungen/${category.titleKey}`,
            isCategory: true,
            children: category.itemKeys.map(itemKey => ({
              key: `/behandlungen/${category.titleKey}/${itemKey}`,
              label: menuLabels[itemKey],
              path: `/behandlungen/${category.titleKey}/${itemKey}`,
              isCategory: false,
            })),
          })),
        },
      ],
    };
    return [root];
  };

  const renderNode = (node: PathNode, level: number = 0) => {
    const isExpanded = expandedNodes.has(node.key);
    const hasChildren = node.children && node.children.length > 0;
    const indent = level * 20;

    return (
      <div key={node.key}>
        <div
          className={`flex items-center py-1 px-2 hover:bg-gray-100 cursor-pointer rounded text-sm ${
            node.isCategory ? 'font-medium text-blue-700' : 'text-gray-600'
          }`}
          style={{ paddingLeft: `${indent + 8}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(node.key);
            } else {
              onPathSelect(node.path, node.isCategory || false);
            }
          }}
        >
          {hasChildren && (
            <svg
              className={`w-4 h-4 mr-2 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
          {!hasChildren && <div className="w-4 mr-2" />}
          <span className="flex-1">{node.label}</span>
          {node.isCategory && (
            <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
              {node.children?.length || 0}
            </span>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div>{node.children!.map(child => renderNode(child, level + 1))}</div>
        )}
      </div>
    );
  };

  const tree = buildPathTree();

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"
          />
        </svg>
        Website Structure
      </h3>
      <div className="space-y-1 max-h-96 overflow-y-auto">{tree.map(node => renderNode(node))}</div>
    </div>
  );
};

// Get all Level 3 treatments from menu config
function getAllLevel3Treatments(): Array<{
  key: MenuKey;
  name: string;
  category: string;
  categoryKey: MenuKey;
}> {
  const treatments: Array<{
    key: MenuKey;
    name: string;
    category: string;
    categoryKey: MenuKey;
  }> = [];

  menuConfig.forEach(category => {
    category.itemKeys.forEach(treatmentKey => {
      treatments.push({
        key: treatmentKey,
        name: menuLabels[treatmentKey],
        category: menuLabels[category.titleKey],
        categoryKey: category.titleKey,
      });
    });
  });

  return treatments;
}

// Get all Level 2 categories from menu config
function getAllLevel2Categories(): Array<{
  key: MenuKey;
  name: string;
  categoryKey: MenuKey;
}> {
  return menuConfig.map(category => ({
    key: category.titleKey,
    name: menuLabels[category.titleKey],
    categoryKey: category.titleKey,
  }));
}

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function CMSPage() {
  const treatments = getAllLevel3Treatments();
  const categories = getAllLevel2Categories();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [uploading, setUploading] = useState<{ [key: string]: boolean }>({});
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [uploadStatus, setUploadStatus] = useState<{ [key: string]: string }>({});
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string[] }>({});
  const [imageExists, setImageExists] = useState<{ [key: string]: boolean }>({});
  const [expandedPrompts, setExpandedPrompts] = useState<{ [key: string]: boolean }>({});
  const [expandedRequirements, setExpandedRequirements] = useState(false);
  const [previewModal, setPreviewModal] = useState<{
    isOpen: boolean;
    treatment: { key: MenuKey; categoryKey: MenuKey } | null;
  }>({
    isOpen: false,
    treatment: null,
  });
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  // Map MenuKey to exact route folder names
  const getRouteFolderName = (treatmentKey: MenuKey): string => {
    const routeMap: Record<MenuKey, string> = {
      // Botox treatments
      augenbrauenlifting: 'augenbrauenlifting',
      migraeneBehandlung: 'migraenebehandlung',
      schwitzenBehandlung: 'schwitzenbehandlung',
      zaehneknirschenBehandlung: 'zaehneknirschenbehandlung',
      bunnyLines: 'bunnylines',
      gesichtsverschmaelerung: 'gesichtsverschmaelerung',
      gummySmile: 'gummysmile',
      kraehenfuesse: 'kraehenfuesse',
      lipFlip: 'lipflip',
      stirnfalten: 'stirnfalten',
      microBotox: 'microbotox',
      mundwinkelAnheben: 'mundwinkelanheben',
      nasenspitzeAnheben: 'nasenspitzeanheben',
      zornesfalte: 'zornesfalte',

      // Hyaluron treatments
      hyaluronidase: 'hyaluronidase',
      jawlineContouring: 'jawlinecontouring',
      kinnaufbau: 'kinnaufbau',
      lippenAufspritzen: 'lippenaufspritzen',
      marionettenfalten: 'marionettenfalten',
      mundfalten: 'mundfalten',
      nasenkorrektur: 'nasenkorrektur',
      russianLipps: 'russianlipps',
      nasolabialfalte: 'nasolabialfalte',
      traenenrinne: 'traenenrinne',
      vLift: 'vlift',
      wangenaufbau: 'wangenaufbau',

      // Biostimulatoren treatments
      polynukleotide: 'polynukleotide',
      prpBehandlung: 'prpbehandlung',
      profhilo: 'profhilo',
      radiesse: 'radiesse',
      sculptra: 'sculptra',
      skinbooster: 'skinbooster',

      // Anti Aging treatments
      prpBehandlungAntiAging: 'prpbehandlungantiaging',
      mesotherapie: 'mesotherapie',
      halsstraffung: 'halsstraffung',
      dekolleteVerjuengung: 'dekolleteverjuengung',
      handverjuengung: 'handverjuengung',
      fadenlifting: 'fadenlifting',
      sonnengeschaedigteHaut: 'sonnengeschaedigtehaut',

      // Bodyshaping treatments
      abnehmespritze: 'abnehmespritze',
      lipolyse: 'lipolyse',
      sculptraBody: 'sculptrabody',

      // Category keys (not used for individual treatments)
      behandlungen: '',
      botox: '',
      hyaluron: '',
      biostimulatoren: '',
      antiAging: '',
      bodyshaping: '',
    };

    return routeMap[treatmentKey] || treatmentKey.toLowerCase();
  };

  // Generate Cloudinary URLs based on treatment key
  const getCloudinaryUrl = (treatmentKey: MenuKey, imageType: 'input' | 'result'): string => {
    const baseUrl = 'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen';

    // Map category keys to URL paths
    const categoryMap: Record<string, string> = {
      botox: 'botox',
      hyaluron: 'hyaluron',
      biostimulatoren: 'biostimulatoren',
      antiAging: 'anti-aging',
      bodyshaping: 'bodyshaping',
    };

    // Check if this is a category key (Level 2)
    const isCategory = menuConfig.some(cat => cat.titleKey === treatmentKey);

    if (isCategory) {
      // For categories, use the category name directly
      const categoryPath = categoryMap[treatmentKey] || treatmentKey.toLowerCase();
      const imageNumber = imageType === 'input' ? '1' : '2';
      return `${baseUrl}/${categoryPath}/${categoryPath}_${imageNumber}`;
    }

    // For treatments (Level 3), find the category
    const category = menuConfig.find(cat => cat.itemKeys.includes(treatmentKey));

    if (!category) return '';

    const categoryPath = categoryMap[category.titleKey] || category.titleKey.toLowerCase();
    const imageNumber = imageType === 'input' ? '1' : '2';
    const folderName = getRouteFolderName(treatmentKey);

    // Return URL without extension - Cloudinary will serve the correct format
    return `${baseUrl}/${categoryPath}/${folderName}/${folderName}_${imageNumber}`;
  };

  // Download image function - opens in new tab
  const downloadImage = (url: string) => {
    window.open(url, '_blank');
  };

  // Open preview modal
  const openPreviewModal = (treatment: { key: MenuKey; categoryKey: MenuKey }) => {
    setPreviewModal({ isOpen: true, treatment });
  };

  // Close preview modal
  const closePreviewModal = () => {
    setPreviewModal({ isOpen: false, treatment: null });
  };

  // Toggle prompt accordion
  const togglePromptAccordion = (treatmentKey: MenuKey) => {
    setExpandedPrompts(prev => ({
      ...prev,
      [treatmentKey]: !prev[treatmentKey],
    }));
  };

  // Toggle requirements accordion
  const toggleRequirementsAccordion = () => {
    setExpandedRequirements(prev => !prev);
  };

  // Copy prompt to clipboard
  const copyPromptToClipboard = async (treatmentKey: MenuKey, categoryKey: MenuKey) => {
    const prompt = getPrompt(categoryKey as keyof typeof promptsConfig, treatmentKey);
    if (prompt) {
      try {
        await navigator.clipboard.writeText(prompt);
        alert('Prompt copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy prompt:', err);
        alert('Failed to copy prompt. Please try again.');
      }
    }
  };

  // Check if image exists before showing it
  const checkImageExists = async (
    treatmentKey: MenuKey,
    imageType: 'input' | 'result'
  ): Promise<boolean> => {
    const url = getCloudinaryUrl(treatmentKey, imageType);
    const retryKey = `${treatmentKey}_${imageType}`;

    try {
      const response = await fetch(url, { method: 'HEAD' });
      const exists = response.ok;
      setImageExists(prev => ({ ...prev, [retryKey]: exists }));
      return exists;
    } catch {
      setImageExists(prev => ({ ...prev, [retryKey]: false }));
      return false;
    }
  };

  // Check URL for valid UUID on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');

    if (uuid === VALID_UUID) {
      setIsAuthenticated(true);
    }
  }, []);

  // Show access denied if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Zugriff verweigert
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Diese Seite ist nur mit gültigem Zugriffsschlüssel verfügbar.
            </p>
            <p className="mt-4 text-center text-xs text-gray-500">
              Verwenden Sie: /cms?uuid=YOUR_UUID
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data:image/...;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  // Upload image function
  const uploadImage = async (
    item: { key: MenuKey; categoryKey: MenuKey },
    file: File,
    imageType: 'input' | 'result'
  ) => {
    const uploadKey = `${item.key}_${imageType}`;

    try {
      setUploading(prev => ({ ...prev, [uploadKey]: true }));
      setUploadProgress(prev => ({ ...prev, [uploadKey]: 0 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Converting image...' }));

      // Convert file to base64
      const imageData = await fileToBase64(file);

      setUploadProgress(prev => ({ ...prev, [uploadKey]: 50 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Uploading to server...' }));

      // Generate expected filename based on item and image type
      const imageNumber = imageType === 'input' ? '1' : '2';
      // Always use WebP extension for consistency with backend conversion
      const routeFolderName = getRouteFolderName(item.key);
      const expectedFileName = `${routeFolderName}_${imageNumber}.webp`;

      // Get the base URL for the upload function
      const getUploadUrl = () => {
        // Check for URL parameter first (for testing different environments)
        const urlParams = new URLSearchParams(window.location.search);
        const customUrl = urlParams.get('uploadUrl');
        if (customUrl) {
          console.log('Using custom upload URL from query param:', customUrl);
          return customUrl;
        }

        // Check for environment variable
        if (process.env.NEXT_PUBLIC_UPLOAD_URL) {
          console.log(
            'Using upload URL from environment variable:',
            process.env.NEXT_PUBLIC_UPLOAD_URL
          );
          return process.env.NEXT_PUBLIC_UPLOAD_URL;
        }

        // Default to current origin for production
        const defaultUrl = `${window.location.origin}/.netlify/functions/upload-images`;
        console.log('Using default upload URL:', defaultUrl);
        console.log('Current origin:', window.location.origin);
        return defaultUrl;
      };

      // Upload to serverless function
      const response = await fetch(getUploadUrl(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          treatmentKey: item.key,
          category: item.categoryKey,
          imageType,
          imageData,
          fileName: expectedFileName,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setUploadProgress(prev => ({ ...prev, [uploadKey]: 100 }));
        setUploadStatus(prev => ({
          ...prev,
          [uploadKey]: 'Uploaded to Cloudinary! ✅',
        }));

        // Note: Cloudinary URLs are now generated dynamically using getCloudinaryUrl()
        // No need to store them in state or localStorage

        // Clear the file input
        if (fileInputRefs.current[uploadKey]) {
          fileInputRefs.current[uploadKey]!.value = '';
        }
      } else {
        // Show detailed error message including filename validation
        const errorMessage = result.details
          ? `${result.error}: ${result.details}`
          : result.error || 'Upload failed';
        throw new Error(errorMessage);
      }
    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus(prev => ({
        ...prev,
        [uploadKey]: `Upload failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      }));
    } finally {
      setUploading(prev => ({ ...prev, [uploadKey]: false }));
    }
  };

  // Validate image dimensions and format
  const validateImage = (
    file: File,
    imageType: 'input' | 'result'
  ): Promise<{ valid: boolean; message: string }> => {
    return new Promise(resolve => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      // Add debugging
      console.log('Validating image:', {
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        imageType,
        url: url.substring(0, 50) + '...',
      });

      img.onload = () => {
        URL.revokeObjectURL(url);

        console.log('Image loaded successfully:', {
          width: img.width,
          height: img.height,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
        });

        // Check dimensions - allow any size, backend will resize to 600x600
        if (img.width < 100 || img.height < 100) {
          resolve({
            valid: false,
            message: `Image is too small. Minimum size: 100x100 pixels. Current size: ${img.width}x${img.height}px`,
          });
          return;
        }

        // Log dimension info for user feedback
        console.log(`Image will be resized from ${img.width}x${img.height}px to 600x600px`);

        // Check format for result images
        if (imageType === 'result') {
          const isValidFormat =
            file.type === 'image/webp' ||
            file.name.toLowerCase().endsWith('.webp') ||
            file.type === 'image/png' ||
            file.name.toLowerCase().endsWith('.png') ||
            file.type === 'image/jpeg' ||
            file.name.toLowerCase().endsWith('.jpg') ||
            file.name.toLowerCase().endsWith('.jpeg');
          if (!isValidFormat) {
            resolve({
              valid: false,
              message: `Result images must be in PNG, JPG, or WebP format. Current format: ${file.type || 'unknown'}`,
            });
            return;
          }
        }

        resolve({ valid: true, message: 'Image is valid' });
      };

      img.onerror = error => {
        console.error('Image failed to load:', error);
        console.log('File details:', {
          name: file.name,
          type: file.type,
          size: file.size,
          lastModified: file.lastModified,
        });
        URL.revokeObjectURL(url);
        resolve({
          valid: false,
          message: 'Invalid image file - failed to load in browser',
        });
      };

      img.src = url;
    });
  };

  // Handle file upload
  const handleFileUpload = async (
    item: { key: MenuKey; categoryKey: MenuKey },
    file: File,
    imageType: 'input' | 'result'
  ) => {
    const previewKey = `${item.key}_${imageType}`;

    // Validate file first
    const validation = await validateImage(file, imageType);
    if (!validation.valid) {
      alert(
        `❌ Image Validation Failed:\n\n${validation.message}\n\nPlease fix these issues and try again.`
      );
      return;
    }

    // Create preview
    const preview = await fileToBase64(file);
    setImagePreviews(prev => ({
      ...prev,
      [previewKey]: [`data:image/${file.type.split('/')[1]};base64,${preview}`],
    }));

    // Upload the file
    await uploadImage(item, file, imageType);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* CMS Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src="/logo.webp" alt="Best of You Aesthetic" className="h-8 w-auto" />
            <span className="text-lg font-semibold text-gray-900">CMS</span>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            Zur Website
          </a>
        </div>
      </header>

      <div className="py-8">
        <div className="container-content">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl font-serif text-gray-800 mb-4">Content Management System</h1>
            </div>

            {/* Main Content Layout */}
            <div className="flex gap-6">
              {/* Left Sidebar - Path Explorer */}
              <div className="w-80 flex-shrink-0">
                <PathExplorer
                  onPathSelect={(path, isCategory) => {
                    console.log('Selected path:', path, 'isCategory:', isCategory);
                    // TODO: Implement path selection logic
                  }}
                />
              </div>

              {/* Right Content Area */}
              <div className="flex-1 min-w-0">
                {/* Image Requirements Accordion */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg mb-8">
                  <button
                    onClick={toggleRequirementsAccordion}
                    className="flex items-center justify-between w-full text-left p-6 hover:bg-blue-100 transition-colors"
                  >
                    <h2 className="text-xl font-semibold text-blue-900">📋 Bildanforderungen</h2>
                    <svg
                      className={`w-6 h-6 transition-transform ${expandedRequirements ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {expandedRequirements && (
                    <div className="px-6 pb-6 text-blue-800 space-y-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="font-medium mb-2">Eingabebild:</div>
                          <ul className="text-sm space-y-1 ml-4">
                            <li>• Automatisch auf 600x600 Pixel angepasst (PNG/JPG)</li>
                            <li>• Aus Midjourney oder bereits vorhanden</li>
                            <li>• Weißer Hintergrund (wird später entfernt)</li>
                            <li>• Gesicht und Oberkörper sichtbar</li>
                            <li>• Professionelle Qualität</li>
                          </ul>
                        </div>
                        <div>
                          <div className="font-medium mb-2">Ergebnisbild:</div>
                          <ul className="text-sm space-y-1 ml-4">
                            <li>• Automatisch auf 600x600 Pixel angepasst (PNG/JPG/WebP)</li>
                            <li>• Hintergrund entfernt</li>
                            <li>• In WebP konvertiert</li>
                            <li>• Markierungen (via ProCreate App)</li>
                            <li>• Gesicht und Oberkörper sichtbar</li>
                            <li>• Professionelle Qualität</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Categories Table */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
                  <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">Kategorie-Management</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Verwalten Sie Bilder und Inhalte für die Hauptkategorien (z.B. botox_1.webp,
                      botox_2.webp)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Eingabebild (600x600)
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Kategoriename
                          </th>
                          <th className="px-2 py-3 text-center text-sm font-medium text-gray-700 uppercase tracking-wider w-16">
                            →
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Ergebnisbild (600x600)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {categories.map(category => (
                          <tr
                            key={category.key}
                            className="hover:bg-gray-50 border-b border-gray-100"
                          >
                            {/* Input Image */}
                            <td className="px-4 py-6">
                              <div className="space-y-3">
                                {/* Image Preview Area */}
                                <div className="w-full min-h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                                  <div className="flex flex-col items-center justify-center gap-2">
                                    {/* Show local preview if uploaded (priority over Cloudinary) */}
                                    {imagePreviews[`${category.key}_input`]?.[0] ? (
                                      <img
                                        src={imagePreviews[`${category.key}_input`][0]}
                                        alt="Eingabebild (Local)"
                                        className="w-72 h-72 object-cover rounded border-2 border-blue-300"
                                      />
                                    ) : imageExists[`${category.key}_input`] ? (
                                      <img
                                        src={getCloudinaryUrl(category.key, 'input')}
                                        alt="Eingabebild (Cloudinary)"
                                        className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                      />
                                    ) : (
                                      <div className="text-center text-gray-500">
                                        <div className="text-4xl mb-2">📷</div>
                                        <p className="text-sm">Kein Bild hochgeladen</p>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Upload Button */}
                                <input
                                  ref={el => {
                                    fileInputRefs.current[`${category.key}_input`] = el;
                                  }}
                                  type="file"
                                  accept="image/png,image/jpeg,image/webp"
                                  disabled={uploading[`${category.key}_input`]}
                                  className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 disabled:opacity-50"
                                  onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      handleFileUpload(category, file, 'input');
                                    }
                                  }}
                                />
                                <div className="text-xs text-gray-400">
                                  Originalbild (PNG/JPG/WebP) - wird automatisch auf 600x600px
                                  angepasst
                                  {imagePreviews[`${category.key}_input`]?.[0] && (
                                    <>
                                      <br />
                                      <span className="text-blue-400 font-medium">
                                        Dateiname: {getRouteFolderName(category.key)}_1.webp
                                      </span>
                                    </>
                                  )}
                                </div>

                                {/* Upload Progress */}
                                {uploading[`${category.key}_input`] && (
                                  <div className="mt-2">
                                    <div className="bg-gray-200 rounded-full h-2">
                                      <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{
                                          width: `${uploadProgress[`${category.key}_input`] || 0}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1">
                                      {uploadStatus[`${category.key}_input`] || 'Uploading...'}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Category Name */}
                            <td className="px-4 py-6">
                              <div className="space-y-3">
                                <div className="text-lg font-medium text-gray-900">
                                  {category.name}
                                </div>
                                <div className="text-sm text-gray-500">Kategorie-Level</div>
                                <div className="text-xs text-gray-400">
                                  URL: behandlungen/{getRouteFolderName(category.key)}/
                                </div>
                              </div>
                            </td>

                            {/* Arrow */}
                            <td className="px-2 py-6 text-center">
                              <div className="text-2xl text-gray-400">→</div>
                            </td>

                            {/* Result Image */}
                            <td className="px-4 py-6">
                              <div className="space-y-3">
                                {/* Image Preview Area */}
                                <div className="w-full min-h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                                  <div className="flex flex-col items-center justify-center gap-2">
                                    {/* Show local preview if uploaded (priority over Cloudinary) */}
                                    {imagePreviews[`${category.key}_result`]?.[0] ? (
                                      <img
                                        src={imagePreviews[`${category.key}_result`][0]}
                                        alt="Ergebnisbild (Local)"
                                        className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                      />
                                    ) : imageExists[`${category.key}_result`] ? (
                                      <img
                                        src={getCloudinaryUrl(category.key, 'result')}
                                        alt="Ergebnisbild (Cloudinary)"
                                        className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                      />
                                    ) : (
                                      <div className="text-center text-gray-500">
                                        <div className="text-4xl mb-2">📷</div>
                                        <p className="text-sm">Kein Bild hochgeladen</p>
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Upload Button */}
                                <input
                                  ref={el => {
                                    fileInputRefs.current[`${category.key}_result`] = el;
                                  }}
                                  type="file"
                                  accept="image/png,image/jpeg,image/webp"
                                  disabled={uploading[`${category.key}_result`]}
                                  className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 disabled:opacity-50"
                                  onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      handleFileUpload(category, file, 'result');
                                    }
                                  }}
                                />
                                <div className="text-xs text-gray-400">
                                  Ergebnisbild (PNG/JPG/WebP) - wird automatisch auf 600x600px
                                  angepasst
                                  {imagePreviews[`${category.key}_result`]?.[0] && (
                                    <>
                                      <br />
                                      <span className="text-green-400 font-medium">
                                        Dateiname: {getRouteFolderName(category.key)}_2.webp
                                      </span>
                                    </>
                                  )}
                                </div>

                                {/* Upload Progress */}
                                {uploading[`${category.key}_result`] && (
                                  <div className="mt-2">
                                    <div className="bg-gray-200 rounded-full h-2">
                                      <div
                                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                                        style={{
                                          width: `${uploadProgress[`${category.key}_result`] || 0}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <p className="text-xs text-gray-600 mt-1">
                                      {uploadStatus[`${category.key}_result`] || 'Uploading...'}
                                    </p>
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Treatments Table */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-800">Behandlungs-Management</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Verwalten Sie Bilder und Inhalte für einzelne Behandlungen (z.B.
                      gummysmile_1.webp, gummysmile_2.webp)
                    </p>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Eingabebild (300x300)
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Behandlungsname
                          </th>
                          <th className="px-2 py-3 text-center text-sm font-medium text-gray-700 uppercase tracking-wider w-16">
                            →
                          </th>
                          <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/4">
                            Ergebnisbild (300x300)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {treatments.map(treatment => (
                          <tr
                            key={treatment.key}
                            className="hover:bg-gray-50 border-b border-gray-100"
                          >
                            {/* Input Image */}
                            <td className="px-4 py-6">
                              <div className="space-y-3">
                                {/* Image Preview Area */}
                                <div className="w-full min-h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                                  <div className="flex flex-col items-center justify-center gap-2">
                                    {/* Show local preview if uploaded (priority over Cloudinary) */}
                                    {imagePreviews[`${treatment.key}_input`]?.[0] ? (
                                      <img
                                        src={imagePreviews[`${treatment.key}_input`][0]}
                                        alt="Eingabebild (Local)"
                                        className="w-72 h-72 object-cover rounded border-2 border-blue-300"
                                      />
                                    ) : imageExists[`${treatment.key}_input`] ? (
                                      <img
                                        src={getCloudinaryUrl(treatment.key, 'input')}
                                        alt={`Eingabebild (${treatment.key}_1.webp)`}
                                        className="w-72 h-72 object-cover rounded border-2 border-blue-300"
                                      />
                                    ) : (
                                      <div className="w-72 h-72 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
                                        <button
                                          onClick={() => checkImageExists(treatment.key, 'input')}
                                          className="text-blue-500 text-sm hover:text-blue-700"
                                        >
                                          Check for Input Image
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  {/* Download Button for Input Image */}
                                  <button
                                    onClick={() =>
                                      downloadImage(getCloudinaryUrl(treatment.key, 'input'))
                                    }
                                    className="absolute top-2 right-2 bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                                    title="Open Input Image in New Tab"
                                  >
                                    <svg
                                      className="w-3 h-3"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                      />
                                    </svg>
                                    Open
                                  </button>
                                </div>

                                {/* Upload Button */}
                                <input
                                  ref={el => {
                                    fileInputRefs.current[`${treatment.key}_input`] = el;
                                  }}
                                  type="file"
                                  accept="image/png,image/jpeg,image/webp"
                                  disabled={uploading[`${treatment.key}_input`]}
                                  className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 disabled:opacity-50"
                                  onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      handleFileUpload(treatment, file, 'input');
                                    }
                                  }}
                                />
                                <div className="text-xs text-gray-400">
                                  Originalbild (PNG/JPG/WebP) - wird automatisch auf 600x600px
                                  angepasst
                                  {imagePreviews[`${treatment.key}_input`]?.[0] && (
                                    <>
                                      <br />
                                      <span className="text-blue-400 font-medium">
                                        Dateiname: {getRouteFolderName(treatment.key)}_1.webp
                                      </span>
                                    </>
                                  )}
                                </div>

                                {/* Upload Progress */}
                                {uploading[`${treatment.key}_input`] && (
                                  <div className="mt-2">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{
                                          width: `${uploadProgress[`${treatment.key}_input`] || 0}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <div className="text-xs text-blue-600 mt-1">
                                      {uploadStatus[`${treatment.key}_input`] || 'Uploading...'}
                                    </div>
                                  </div>
                                )}

                                {/* Upload Status */}
                                {uploadStatus[`${treatment.key}_input`] &&
                                  !uploading[`${treatment.key}_input`] && (
                                    <div className="mt-2 text-xs">
                                      {uploadStatus[`${treatment.key}_input`].includes('✅') ? (
                                        <div className="text-green-600">
                                          {uploadStatus[`${treatment.key}_input`]}
                                        </div>
                                      ) : uploadStatus[`${treatment.key}_input`].includes(
                                          'failed'
                                        ) ? (
                                        <div className="text-red-600">
                                          {uploadStatus[`${treatment.key}_input`]}
                                        </div>
                                      ) : (
                                        <div className="text-blue-600">
                                          {uploadStatus[`${treatment.key}_input`]}
                                        </div>
                                      )}
                                    </div>
                                  )}
                              </div>
                            </td>

                            {/* Treatment Name */}
                            <td className="px-4 py-6">
                              <div className="text-sm font-medium text-gray-900">
                                {treatment.name}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{treatment.category}</div>
                              <div className="text-xs text-gray-400 font-mono mt-1">
                                {treatment.key}
                              </div>

                              {/* Preview Button */}
                              <button
                                onClick={() => openPreviewModal(treatment)}
                                className="mt-3 bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded text-xs flex items-center gap-1"
                                title="Preview Both Images"
                              >
                                <svg
                                  className="w-3 h-3"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                  />
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                  />
                                </svg>
                                Preview
                              </button>

                              {/* Midjourney Prompt Accordion */}
                              <div className="mt-3">
                                <button
                                  onClick={() => togglePromptAccordion(treatment.key)}
                                  className="flex items-center justify-between w-full text-left bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded text-xs font-medium text-gray-700"
                                >
                                  <span>Midjourney Prompt</span>
                                  <svg
                                    className={`w-4 h-4 transition-transform ${expandedPrompts[treatment.key] ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M19 9l-7 7-7-7"
                                    />
                                  </svg>
                                </button>

                                {expandedPrompts[treatment.key] && (
                                  <div className="mt-2 p-3 bg-gray-50 rounded border">
                                    <div className="text-xs text-gray-600 mb-2">
                                      Copy this prompt to Midjourney for generating input images:
                                    </div>
                                    <div className="bg-white p-2 rounded border text-xs font-mono text-gray-800 whitespace-pre-wrap break-words">
                                      {getPrompt(
                                        treatment.categoryKey as keyof typeof promptsConfig,
                                        treatment.key
                                      ) || 'No prompt available for this treatment.'}
                                    </div>
                                    <button
                                      onClick={() =>
                                        copyPromptToClipboard(treatment.key, treatment.categoryKey)
                                      }
                                      className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                                    >
                                      <svg
                                        className="w-3 h-3"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth={2}
                                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                        />
                                      </svg>
                                      Copy Prompt
                                    </button>
                                  </div>
                                )}
                              </div>
                            </td>

                            {/* Arrow between input and treatment */}
                            <td className="px-2 py-4 w-16">
                              <div className="flex items-center justify-center h-full">
                                <div className="text-2xl text-blue-500">→</div>
                              </div>
                            </td>

                            {/* Result Image */}
                            <td className="px-4 py-6">
                              <div className="space-y-3">
                                {/* Image Preview Area */}
                                <div className="w-full min-h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                                  <div className="flex flex-col items-center justify-center gap-2">
                                    {/* Show local preview if uploaded (priority over Cloudinary) */}
                                    {imagePreviews[`${treatment.key}_result`]?.[0] ? (
                                      <img
                                        src={imagePreviews[`${treatment.key}_result`][0]}
                                        alt="Ergebnisbild (Local)"
                                        className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                      />
                                    ) : imageExists[`${treatment.key}_result`] ? (
                                      <img
                                        src={getCloudinaryUrl(treatment.key, 'result')}
                                        alt={`Ergebnisbild (${treatment.key}_2.webp)`}
                                        className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                      />
                                    ) : (
                                      <div className="w-72 h-72 bg-gray-100 rounded border-2 border-dashed border-gray-300 flex items-center justify-center">
                                        <button
                                          onClick={() => checkImageExists(treatment.key, 'result')}
                                          className="text-green-500 text-sm hover:text-green-700"
                                        >
                                          Check for Result Image
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  {/* Download Button for Result Image */}
                                  <button
                                    onClick={() =>
                                      downloadImage(getCloudinaryUrl(treatment.key, 'result'))
                                    }
                                    className="absolute top-2 right-2 bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1"
                                    title="Open Result Image in New Tab"
                                  >
                                    <svg
                                      className="w-3 h-3"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                      />
                                    </svg>
                                    Open
                                  </button>
                                </div>

                                {/* Upload Button */}
                                <input
                                  ref={el => {
                                    fileInputRefs.current[`${treatment.key}_result`] = el;
                                  }}
                                  type="file"
                                  accept="image/png,image/jpeg,image/webp"
                                  disabled={uploading[`${treatment.key}_result`]}
                                  className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100 disabled:opacity-50"
                                  onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                      handleFileUpload(treatment, file, 'result');
                                    }
                                  }}
                                />

                                {/* Upload Progress */}
                                {uploading[`${treatment.key}_result`] && (
                                  <div className="mt-2">
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                      <div
                                        className="bg-green-600 h-2 rounded-full transition-all duration-300"
                                        style={{
                                          width: `${uploadProgress[`${treatment.key}_result`] || 0}%`,
                                        }}
                                      ></div>
                                    </div>
                                    <div className="text-xs text-green-600 mt-1">
                                      {uploadStatus[`${treatment.key}_result`] || 'Uploading...'}
                                    </div>
                                  </div>
                                )}

                                {/* Upload Status */}
                                {uploadStatus[`${treatment.key}_result`] &&
                                  !uploading[`${treatment.key}_result`] && (
                                    <div className="mt-2 text-xs">
                                      {uploadStatus[`${treatment.key}_result`].includes('✅') ? (
                                        <div className="text-green-600">
                                          {uploadStatus[`${treatment.key}_result`]}
                                        </div>
                                      ) : uploadStatus[`${treatment.key}_result`].includes(
                                          'failed'
                                        ) ? (
                                        <div className="text-red-600">
                                          {uploadStatus[`${treatment.key}_result`]}
                                        </div>
                                      ) : (
                                        <div className="text-green-600">
                                          {uploadStatus[`${treatment.key}_result`]}
                                        </div>
                                      )}
                                    </div>
                                  )}

                                <div className="text-xs text-gray-400">
                                  Ergebnisbild (PNG/JPG/WebP) - wird automatisch auf 600x600px
                                  angepasst
                                  {imagePreviews[`${treatment.key}_result`]?.[0] && (
                                    <>
                                      <br />
                                      <span className="text-green-400 font-medium">
                                        Dateiname: {getRouteFolderName(treatment.key)}_2.webp
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Modal */}
            {previewModal.isOpen && previewModal.treatment && (
              <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
                  {/* Modal Header */}
                  <div className="flex items-center justify-between p-4 border-b">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Preview: {previewModal.treatment.key}
                    </h3>
                    <button
                      onClick={closePreviewModal}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Input Image */}
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-blue-600 flex items-center gap-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          Input Image (Original)
                        </h4>
                        <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
                          <img
                            src={getCloudinaryUrl(previewModal.treatment.key, 'input')}
                            alt={`Input: ${previewModal.treatment.key}_1.webp`}
                            className="max-w-full max-h-96 object-contain rounded"
                            onError={e => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling?.classList.remove('hidden');
                            }}
                          />
                          <div className="hidden text-gray-500 text-center">
                            <svg
                              className="w-16 h-16 mx-auto mb-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <p>Image not available</p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            previewModal.treatment &&
                            downloadImage(getCloudinaryUrl(previewModal.treatment.key, 'input'))
                          }
                          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm flex items-center justify-center gap-2"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          Open Input Image
                        </button>
                      </div>

                      {/* Result Image */}
                      <div className="space-y-3">
                        <h4 className="text-md font-medium text-green-600 flex items-center gap-2">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          Result Image (Processed)
                        </h4>
                        <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
                          <img
                            src={getCloudinaryUrl(previewModal.treatment.key, 'result')}
                            alt={`Result: ${previewModal.treatment.key}_2.webp`}
                            className="max-w-full max-h-96 object-contain rounded"
                            onError={e => {
                              e.currentTarget.style.display = 'none';
                              e.currentTarget.nextElementSibling?.classList.remove('hidden');
                            }}
                          />
                          <div className="hidden text-gray-500 text-center">
                            <svg
                              className="w-16 h-16 mx-auto mb-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                            <p>Image not available</p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            previewModal.treatment &&
                            downloadImage(getCloudinaryUrl(previewModal.treatment.key, 'result'))
                          }
                          className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm flex items-center justify-center gap-2"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                          Open Result Image
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

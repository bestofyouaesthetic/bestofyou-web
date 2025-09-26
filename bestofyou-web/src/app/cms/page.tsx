'use client';

import React, { useState, useRef, useEffect } from 'react';
import { type MenuKey, getPrompt, promptsConfig } from '@/config/menu';
import {
  cmsCategories,
  cmsTreatments,
  homeTreatmentCards,
  type CMSItem,
} from '@/config/cms-models';

// Path Explorer Component
interface PathNode {
  key: string;
  label: string;
  path: string;
  children?: PathNode[];
  isCategory?: boolean;
}

const PathExplorer: React.FC<{
  onPathSelect: (path: string) => void;
  selectedPath: string;
}> = ({ onPathSelect, selectedPath }) => {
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
          key: '/home-treatment-cards',
          label: 'Home Treatment Cards',
          path: '/home-treatment-cards',
          isCategory: true,
          children: homeTreatmentCards.map(card => ({
            key: `/home-treatment-cards/${card.key}`,
            label: card.name,
            path: `/home-treatment-cards/${card.key}`,
            isCategory: false,
          })),
        },
        {
          key: '/behandlungen',
          label: 'Behandlungen',
          path: '/behandlungen',
          isCategory: true,
          children: cmsCategories.map(category => ({
            key: `/behandlungen/${category.key}`,
            label: category.name,
            path: `/behandlungen/${category.key}`,
            isCategory: true,
            children: category.children.map(treatment => ({
              key: `/behandlungen/${category.key}/${treatment.key}`,
              label: treatment.name,
              path: `/behandlungen/${category.key}/${treatment.key}`,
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
    const indent = level * 12;

    return (
      <div key={node.key}>
        <div
          className={`flex items-center py-1 px-2 hover:bg-gray-100 cursor-pointer rounded text-sm ${
            node.key === selectedPath
              ? 'bg-blue-100 text-blue-800 font-medium'
              : node.isCategory
                ? 'font-medium text-blue-700'
                : 'text-gray-600'
          }`}
          style={{ paddingLeft: `${indent + 8}px` }}
          onClick={() => {
            if (hasChildren) {
              toggleNode(node.key);
            }
            // Always allow selection, even for categories
            onPathSelect(node.path);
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
          <span className="flex-1 truncate">{node.label}</span>
          {node.isCategory && (
            <span className="text-xs bg-blue-100 text-blue-600 px-1 py-0.5 rounded text-xs">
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
    <div className="bg-white border border-gray-200 p-3 h-full flex flex-col">
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center flex-shrink-0">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        Structure
      </h3>
      <div className="space-y-1 flex-1 overflow-y-auto text-sm pr-2">
        {tree.map(node => renderNode(node))}
      </div>
    </div>
  );
};

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function CMSPage() {
  // Use model-based data
  const treatments = cmsTreatments;
  const categories = cmsCategories;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [uploading, setUploading] = useState<{ [key: string]: boolean }>({});
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [uploadStatus, setUploadStatus] = useState<{ [key: string]: string }>({});
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string[] }>({});
  // const [imageExists, setImageExists] = useState<{ [key: string]: boolean }>({});
  const [expandedPrompts, setExpandedPrompts] = useState<{ [key: string]: boolean }>({});
  const [refreshKey, setRefreshKey] = useState(0);
  const [previewModal, setPreviewModal] = useState<{
    isOpen: boolean;
    treatment: { key: MenuKey; categoryKey: MenuKey } | null;
  }>({
    isOpen: false,
    treatment: null,
  });
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  // Filter state - start with home treatment cards
  const [selectedPath, setSelectedPath] = useState<string>('/home-treatment-cards');
  const [selectedItems, setSelectedItems] = useState<CMSItem[]>([]);

  // Helper functions now use model data

  const getCloudinaryUrl = (treatmentKey: MenuKey): string => {
    // Check if we're in the home treatment cards section
    if (
      selectedPath === '/home-treatment-cards' ||
      selectedPath.startsWith('/home-treatment-cards/')
    ) {
      const homeCard = homeTreatmentCards.find(card => card.key === treatmentKey);
      if (homeCard) {
        return homeCard.imageUrl;
      }
    }

    // For regular behandlungen items
    const baseUrl = 'https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen';

    // Map category keys to URL paths
    const categoryMap: Record<string, string> = {
      botox: 'botox',
      hyaluron: 'hyaluron',
      biostimulatoren: 'biostimulatoren',
      antiAging: 'antiAging', // Updated to match actual Cloudinary path
      bodyshaping: 'bodyshaping',
    };

    // Check if this is a category key (Level 2)
    const isCategory = cmsCategories.some(cat => cat.key === treatmentKey);

    if (isCategory) {
      // For categories, use the category name directly - use simple naming without _2
      const categoryPath = categoryMap[treatmentKey] || treatmentKey.toLowerCase();
      return `${baseUrl}/${categoryPath}/${categoryPath}.webp`;
    }

    // For treatments (Level 3), find the category - always use _2
    const category = cmsCategories.find(cat =>
      cat.children.some(child => child.key === treatmentKey)
    );
    if (!category) return '';

    const categoryPath = categoryMap[category.key] || category.key.toLowerCase();
    const routeFolderName = treatmentKey.toLowerCase();

    // Special handling for antiAging to match actual Cloudinary structure
    if (treatmentKey === 'antiAging') {
      return `${baseUrl}/antiAging/antiaging/antiaging_2.webp`;
    }

    // Return URL with .webp extension - Cloudinary will serve the latest version
    return `${baseUrl}/${categoryPath}/${routeFolderName}/${routeFolderName}_2.webp`;
  };

  // Download image function - opens in new tab
  const downloadImage = (url: string) => {
    window.open(url, '_blank');
  };

  // Check if image exists before showing it (currently unused but kept for future functionality)
  // const checkImageExists = async (treatmentKey: MenuKey): Promise<boolean> => {
  //   const url = getCloudinaryUrl(treatmentKey);
  //   const retryKey = `${treatmentKey}_result`;
  //   try {
  //     const response = await fetch(url, { method: 'HEAD' });
  //     const exists = response.ok;
  //     setImageExists(prev => ({ ...prev, [retryKey]: exists }));
  //     return exists;
  //   } catch {
  //     setImageExists(prev => ({ ...prev, [retryKey]: false }));
  //     return false;
  //   }
  // };

  // Check URL for valid UUID on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');

    if (uuid === VALID_UUID) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  // Filter items based on selected path
  useEffect(() => {
    if (selectedPath === '/') {
      // Show all categories and treatments
      setSelectedItems([...categories, ...treatments]);
    } else if (selectedPath === '/home-treatment-cards') {
      // Show home treatment cards
      setSelectedItems(homeTreatmentCards);
    } else if (selectedPath.startsWith('/home-treatment-cards/')) {
      // Show specific home treatment card
      const pathParts = selectedPath.split('/');
      const cardKey = pathParts[2];
      const card = homeTreatmentCards.find(c => c.key === cardKey);
      if (card) {
        setSelectedItems([card]);
      } else {
        setSelectedItems([]);
      }
    } else if (selectedPath === '/behandlungen') {
      // Show only categories
      setSelectedItems(categories);
    } else if (selectedPath.startsWith('/behandlungen/')) {
      const pathParts = selectedPath.split('/');

      if (pathParts.length === 3) {
        // Show specific category and its treatments
        const categoryKey = pathParts[2];
        const category = categories.find(cat => cat.key === categoryKey);

        if (category) {
          setSelectedItems([category, ...category.children]);
        } else {
          setSelectedItems([]);
        }
      } else if (pathParts.length === 4) {
        // Show specific treatment
        const categoryKey = pathParts[2];
        const treatmentKey = pathParts[3];
        const treatment = treatments.find(
          t => t.key === treatmentKey && t.categoryKey === categoryKey
        );
        if (treatment) {
          setSelectedItems([treatment]);
        } else {
          setSelectedItems([]);
        }
      } else {
        setSelectedItems([]);
      }
    } else {
      setSelectedItems([]);
    }
  }, [selectedPath, categories, treatments, homeTreatmentCards]);

  // Handle path selection
  const handlePathSelect = (path: string) => {
    setSelectedPath(path);
  };

  // Copy prompt to clipboard
  const copyPromptToClipboard = async (treatmentKey: MenuKey, categoryKey: MenuKey) => {
    const prompt = getPrompt(categoryKey as keyof typeof promptsConfig, treatmentKey);
    if (prompt) {
      try {
        await navigator.clipboard.writeText(prompt);
        alert('Prompt copied to clipboard!');
      } catch {
        alert('Failed to copy prompt. Please try again.');
      }
    }
  };

  // Toggle prompt accordion
  const togglePromptAccordion = (treatmentKey: MenuKey) => {
    setExpandedPrompts(prev => ({
      ...prev,
      [treatmentKey]: !prev[treatmentKey],
    }));
  };

  // Open preview modal
  const openPreviewModal = (treatment: { key: MenuKey; categoryKey: MenuKey }) => {
    setPreviewModal({
      isOpen: true,
      treatment,
    });
  };

  // Close preview modal
  const closePreviewModal = () => {
    setPreviewModal({
      isOpen: false,
      treatment: null,
    });
  };

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    console.log('🔄 fileToBase64 called with file:', file.name, file.size, file.type);
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      console.log('📖 FileReader created, starting read...');

      reader.onload = () => {
        console.log('✅ FileReader onload triggered');
        const result = reader.result as string;
        console.log('📄 Result length:', result.length);
        const base64 = result.split(',')[1];
        console.log('🔢 Base64 length:', base64.length);
        resolve(base64);
      };

      reader.onerror = error => {
        console.error('❌ FileReader error:', error);
        reject(new Error(`Failed to read file: ${file.name}`));
      };

      console.log('🚀 Starting readAsDataURL...');
      reader.readAsDataURL(file);
    });
  };

  // Upload image function
  const uploadImage = async (item: { key: MenuKey; categoryKey: MenuKey }, file: File) => {
    console.log('🎯 uploadImage function called!');
    const uploadKey = `${item.key}_result`; // Always use result

    console.log('🚀 Starting upload for:', {
      key: item.key,
      categoryKey: item.categoryKey,
      fileName: file.name,
    });

    try {
      console.log('📊 Setting upload state...');
      setUploading(prev => ({ ...prev, [uploadKey]: true }));
      setUploadProgress(prev => ({ ...prev, [uploadKey]: 0 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Converting image...' }));
      console.log('✅ Upload state set');

      // Convert file to base64
      console.log('🔄 Converting file to base64...');
      const imageData = await fileToBase64(file);
      console.log('✅ Base64 conversion complete, length:', imageData.length);

      setUploadProgress(prev => ({ ...prev, [uploadKey]: 50 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Uploading to server...' }));
      console.log('📊 Progress updated to 50%');

      // Get expected filename from model data
      const cmsItem = [...cmsCategories, ...cmsTreatments, ...homeTreatmentCards].find(
        cmsItem => cmsItem.key === item.key
      );
      const expectedFileName = cmsItem?.expectedFileName || `${item.key.toLowerCase()}_2.webp`;

      // Get the base URL for the upload function
      const getUploadUrl = () => {
        // Check for URL parameter first (for testing different environments)
        const urlParams = new URLSearchParams(window.location.search);
        const customUrl = urlParams.get('uploadUrl');
        console.log('🔍 URL params:', window.location.search);
        console.log('🔍 Custom URL from params:', customUrl);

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
      const uploadUrl = getUploadUrl();
      const requestBody = {
        treatmentKey: item.key,
        category: item.categoryKey,
        imageData,
        fileName: expectedFileName,
      };

      console.log('📤 Uploading to:', uploadUrl);
      console.log('📦 Request body keys:', Object.keys(requestBody));
      console.log('📝 Expected filename:', expectedFileName);

      const response = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      console.log('📥 Response status:', response.status);
      console.log('📥 Response result:', result);

      if (response.ok) {
        setUploadProgress(prev => ({ ...prev, [uploadKey]: 100 }));
        setUploadStatus(prev => ({
          ...prev,
          [uploadKey]: 'Uploaded to Cloudinary! ✅',
        }));

        // Keep the local preview visible - don't clear it after upload
        // The user can see both the local preview and the Cloudinary URL

        // Force refresh of the preview by updating refresh key
        setRefreshKey(prev => prev + 1);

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
  const validateImage = (file: File): Promise<{ valid: boolean; message: string }> => {
    return new Promise(resolve => {
      const img = new Image();
      const url = URL.createObjectURL(file);

      // Add debugging
      console.log('Validating image:', {
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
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

        // Check dimensions
        if (img.width < 100 || img.height < 100) {
          resolve({
            valid: false,
            message: `Image too small. Minimum size: 100x100px. Current size: ${img.width}x${img.height}px`,
          });
          return;
        }

        // Log dimension info for user feedback
        console.log(`Image will be resized from ${img.width}x${img.height}px to 300x300px`);

        // Check format for images (always validate as result)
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
            message: `Images must be in PNG, JPG, or WebP format. Current format: ${file.type || 'unknown'}`,
          });
          return;
        }

        resolve({ valid: true, message: 'Image is valid' });
      };

      img.onerror = error => {
        URL.revokeObjectURL(url);
        console.error('Image validation error:', error);
        resolve({
          valid: false,
          message: 'Invalid image file. Please select a valid image.',
        });
      };

      img.src = url;
    });
  };

  // Handle file upload
  const handleFileUpload = async (item: { key: MenuKey; categoryKey: MenuKey }, file: File) => {
    console.log('🎯 handleFileUpload called with:', {
      key: item.key,
      categoryKey: item.categoryKey,
      fileName: file.name,
      fileSize: file.size,
    });

    const previewKey = `${item.key}_result`; // Always use result for preview

    // Validate file first
    console.log('🔍 Starting file validation...');
    const validation = await validateImage(file);
    console.log('✅ Validation result:', validation);

    if (!validation.valid) {
      console.log('❌ Validation failed:', validation.message);
      alert(
        `❌ Image Validation Failed:\n\n${validation.message}\n\nPlease fix these issues and try again.`
      );
      return;
    }

    // Create preview
    console.log('🖼️ Creating preview...');
    const preview = await fileToBase64(file);
    console.log('✅ Preview created, length:', preview.length);

    console.log('📝 Setting image previews state...');
    const previewDataUrl = `data:image/${file.type.split('/')[1]};base64,${preview}`;
    console.log('🖼️ Preview data URL length:', previewDataUrl.length);

    setImagePreviews(prev => ({
      ...prev,
      [previewKey]: [previewDataUrl],
    }));
    console.log('✅ Preview set in state');

    // Upload the file (always as result)
    console.log('🚀 Starting upload process...');
    try {
      await uploadImage(item, file);
      console.log('✅ Upload process completed successfully');
    } catch (error) {
      console.error('❌ Upload process failed:', error);
      throw error;
    }
  };

  // Show authentication screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Zugriff verweigert
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Bitte geben Sie einen gültigen UUID-Parameter in der URL an.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Generic card component for rendering CMS items
  const renderCMSCard = (items: CMSItem[], title: string, description: string) => (
    <div className="bg-white shadow-sm border border-gray-200">
      <div className="px-4 py-3 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
      <div className="p-4">
        <div className="space-y-6">
          {items.map(item => (
            <div key={item.key} className="flex gap-6 p-4 border border-gray-200 hover:bg-gray-50">
              {/* Left: Image Container (300x300) */}
              <div className="flex-shrink-0">
                {/* Path above image */}
                <div className="mb-2 text-xs text-gray-600 font-mono bg-gray-100 px-2 py-1">
                  <div className="truncate">{item.path}</div>
                  {uploadStatus[`${item.key}_result`]?.includes('Uploaded to Cloudinary') && (
                    <div className="text-green-600 text-xs mt-1 truncate">
                      Cloudinary: {getCloudinaryUrl(item.key)}
                    </div>
                  )}
                </div>

                {/* Image Preview Area - Fixed 300x300 */}
                <div className="w-[300px] h-[300px] bg-gray-100 border border-gray-300 flex items-center justify-center relative overflow-hidden">
                  <div className="flex flex-col items-center justify-center gap-2 w-full h-full">
                    {imagePreviews[`${item.key}_result`]?.[0] ? (
                      <div className="relative w-full h-full">
                        <img
                          src={imagePreviews[`${item.key}_result`][0]}
                          alt="Bild (Local Preview)"
                          className="w-[300px] h-[300px] object-cover"
                        />
                        {/* Show upload status as overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white text-xs p-2">
                          <div className="truncate">Local Preview</div>
                          {uploadStatus[`${item.key}_result`]?.includes(
                            'Uploaded to Cloudinary'
                          ) && (
                            <div className="truncate text-green-300">✓ Uploaded to Cloudinary</div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <img
                        key={`${item.key}-${refreshKey}`}
                        src={`${getCloudinaryUrl(item.key)}?t=${Date.now()}&v=${Math.random()}&refresh=${refreshKey}`}
                        alt={`Bild (${item.expectedFileName})`}
                        className="w-[300px] h-[300px] object-cover"
                        onError={e => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    )}
                    <div className="hidden text-center text-gray-500">
                      <div className="text-4xl mb-2">📷</div>
                      <p className="text-sm">Kein Bild hochgeladen</p>
                    </div>
                  </div>

                  {/* Download Button */}
                  <button
                    onClick={() => downloadImage(item.imageUrl)}
                    className="absolute top-2 right-2 bg-green-500 hover:bg-green-600 text-white px-2 py-1 text-xs flex items-center gap-1"
                    title="Open Image in New Tab"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <div className="mt-3">
                  <input
                    ref={el => {
                      fileInputRefs.current[`${item.key}_result`] = el;
                    }}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    disabled={uploading[`${item.key}_result`]}
                    className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 disabled:opacity-50"
                    onChange={e => {
                      console.log('📁 File input changed, files:', e.target.files);
                      const file = e.target.files?.[0];
                      if (file) {
                        console.log('📄 File selected:', file.name, file.type, file.size);
                        handleFileUpload(item, file);
                      } else {
                        console.log('❌ No file selected');
                      }
                    }}
                  />
                  <div className="text-xs text-gray-400 mt-1">
                    Bild (PNG/JPG/WebP) - wird automatisch auf 300x300px angepasst
                    {imagePreviews[`${item.key}_result`]?.[0] && (
                      <>
                        <br />
                        <span className="text-green-400 font-medium">
                          Dateiname: {item.expectedFileName}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Upload Progress */}
                  {uploading[`${item.key}_result`] && (
                    <div className="mt-2">
                      <div className="bg-gray-200 h-2">
                        <div
                          className="bg-green-600 h-2 transition-all duration-300"
                          style={{
                            width: `${uploadProgress[`${item.key}_result`] || 0}%`,
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {uploadStatus[`${item.key}_result`] || 'Uploading...'}
                      </p>
                    </div>
                  )}

                  {/* Upload Status */}
                  {uploadStatus[`${item.key}_result`] && !uploading[`${item.key}_result`] && (
                    <div className="mt-2 text-xs">
                      {uploadStatus[`${item.key}_result`].includes('✅') ? (
                        <div className="text-green-600">{uploadStatus[`${item.key}_result`]}</div>
                      ) : uploadStatus[`${item.key}_result`].includes('failed') ? (
                        <div className="text-red-600">{uploadStatus[`${item.key}_result`]}</div>
                      ) : (
                        <div className="text-green-600">{uploadStatus[`${item.key}_result`]}</div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Content Management Area */}
              <div className="flex-1">
                <div className="space-y-4">
                  {/* Item Info */}
                  <div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-medium text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-500 mt-1">
                          {item.isCategory ? 'Kategorie-Level' : item.category}
                        </div>
                        <div className="text-xs text-gray-400 font-mono mt-1">{item.key}</div>
                      </div>
                      <a
                        href={`${window.location.origin.replace('/cms', '')}/de${item.path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 text-xs flex items-center gap-1"
                        title="In neuem Tab öffnen"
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
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                        Diese Seite anzeigen
                      </a>
                    </div>
                  </div>

                  {/* Content Management Placeholder */}
                  <div className="bg-gray-50 border border-gray-200 p-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Content Management</h4>
                    <div className="space-y-3">
                      <div className="text-xs text-gray-600">
                        <p className="mb-2">Manage content for this page:</p>
                        <ul className="space-y-1">
                          <li className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-blue-500 mr-2"></div>
                            Page title and description
                          </li>
                          <li className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-green-500 mr-2"></div>
                            SEO metadata
                          </li>
                          <li className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-purple-500 mr-2"></div>
                            Text content
                          </li>
                          <li className="flex items-center">
                            <div className="w-1.5 h-1.5 bg-orange-500 mr-2"></div>
                            Pricing info
                          </li>
                        </ul>
                      </div>
                      <div className="bg-gray-100 p-2 text-center">
                        <div className="text-gray-400 text-xs">
                          <svg
                            className="w-4 h-4 mx-auto mb-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                          Coming Soon
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {!item.isCategory && (
                    <div className="space-y-2">
                      {/* Preview Button */}
                      <button
                        onClick={() => openPreviewModal(item)}
                        className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 text-xs flex items-center gap-1"
                        title="Preview Image"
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
                      <div>
                        <button
                          onClick={() => togglePromptAccordion(item.key)}
                          className="flex items-center justify-between w-full text-left bg-gray-100 hover:bg-gray-200 px-3 py-2 text-xs font-medium text-gray-700"
                        >
                          <span>Midjourney Prompt</span>
                          <svg
                            className={`w-4 h-4 transition-transform ${expandedPrompts[item.key] ? 'rotate-180' : ''}`}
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

                        {expandedPrompts[item.key] && (
                          <div className="mt-2 p-3 bg-gray-50 border">
                            <div className="text-xs text-gray-600 mb-2">
                              Copy this prompt to Midjourney for generating images:
                            </div>
                            <div className="bg-white p-2 border text-xs font-mono text-gray-800 whitespace-pre-wrap break-words">
                              {item.midjourneyPrompt || 'No prompt available for this treatment.'}
                            </div>
                            <button
                              onClick={() => copyPromptToClipboard(item.key, item.categoryKey)}
                              className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 text-xs flex items-center gap-1"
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
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* CMS Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src="/logo.webp" alt="Best of You Aesthetic" className="h-8 w-auto" />
            <h1 className="text-xl font-bold text-gray-900">Content Management System</h1>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Zur Hauptseite (neuer Tab)
          </a>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* Left Sidebar - Path Explorer */}
        <div className="w-80 bg-white border-r border-gray-200">
          <PathExplorer onPathSelect={handlePathSelect} selectedPath={selectedPath} />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-6 p-4">
            {selectedItems.length > 0 ? (
              renderCMSCard(
                selectedItems,
                selectedPath === '/'
                  ? 'Alle Inhalte'
                  : selectedPath === '/home-treatment-cards'
                    ? 'Home Treatment Cards'
                    : selectedPath.startsWith('/home-treatment-cards/')
                      ? 'Home Treatment Card'
                      : selectedPath === '/behandlungen'
                        ? 'Kategorie-Management'
                        : selectedPath.startsWith('/behandlungen/') &&
                            selectedPath.split('/').length === 3
                          ? 'Kategorie & Behandlungen'
                          : 'Behandlungs-Management',
                selectedPath === '/'
                  ? 'Verwalten Sie alle Bilder und Inhalte'
                  : selectedPath === '/home-treatment-cards'
                    ? 'Verwalten Sie Bilder für die Homepage Treatment Cards ([treatment]/[treatment]_home_card_2.webp - Sibling zu behandlungen)'
                    : selectedPath.startsWith('/home-treatment-cards/')
                      ? 'Verwalten Sie Bilder für diese Homepage Treatment Card ([treatment]/[treatment]_home_card_2.webp - Sibling zu behandlungen)'
                      : selectedPath === '/behandlungen'
                        ? 'Verwalten Sie Bilder für alle Kategorien (z.B. botox_2.webp)'
                        : selectedPath.startsWith('/behandlungen/') &&
                            selectedPath.split('/').length === 3
                          ? 'Verwalten Sie Bilder für diese Kategorie und ihre Behandlungen'
                          : 'Verwalten Sie Bilder für diese Behandlung (z.B. gummysmile_2.webp)'
              )
            ) : (
              <div className="bg-white shadow-sm border border-gray-200 p-8 text-center">
                <div className="text-gray-500">
                  <svg
                    className="w-12 h-12 mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Keine Inhalte ausgewählt
                  </h3>
                  <p className="text-sm text-gray-600">
                    Wählen Sie einen Pfad im Explorer aus, um Inhalte zu verwalten.
                  </p>
                </div>
              </div>
            )}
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
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              <div className="flex justify-center">
                {/* Single Image */}
                <div className="space-y-3 max-w-2xl">
                  <h4 className="text-md font-medium text-green-600 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Image Preview
                  </h4>
                  <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
                    <img
                      src={getCloudinaryUrl(previewModal.treatment.key)}
                      alt={`Image: ${previewModal.treatment.key}_2.webp`}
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
                      downloadImage(getCloudinaryUrl(previewModal.treatment.key))
                    }
                    className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    Open Image
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

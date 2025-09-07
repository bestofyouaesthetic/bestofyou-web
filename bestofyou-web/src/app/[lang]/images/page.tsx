'use client';

import React, { useState, useRef, useEffect } from 'react';
import { menuConfig, menuLabels, type MenuKey } from '@/config/menu';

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

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function ImageManagementPage() {
  const treatments = getAllLevel3Treatments();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [uploading, setUploading] = useState<{ [key: string]: boolean }>({});
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
  const [uploadStatus, setUploadStatus] = useState<{ [key: string]: string }>({});
  const [imagePreviews, setImagePreviews] = useState<{ [key: string]: string[] }>({});
  const [cloudinaryUrls, setCloudinaryUrls] = useState<{ [key: string]: string[] }>({});
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  // Check URL for valid UUID on page load and load saved Cloudinary URLs
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');

    if (uuid === VALID_UUID) {
      setIsAuthenticated(true);

      // Load saved Cloudinary URLs from localStorage
      const savedUrls = localStorage.getItem('cloudinaryUrls');
      if (savedUrls) {
        try {
          const parsedUrls = JSON.parse(savedUrls);
          setCloudinaryUrls(parsedUrls);
        } catch (error) {
          console.error('Error loading saved URLs:', error);
        }
      }

      // Add hardcoded Cloudinary URLs for testing
      setCloudinaryUrls(prev => ({
        ...prev,
        augenbrauenlifting_input: [
          'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/augenbrauenlifting/augenbrauenlifting_1.webp',
        ],
        augenbrauenlifting_result: [
          'https://res.cloudinary.com/dxf2yr7ql/image/upload/v1757274113/behandlungen/botox/augenbrauenlifting/augenbrauenlifting_2.webp',
        ],
      }));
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
              Verwenden Sie: /images?uuid=YOUR_UUID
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
    treatment: { key: MenuKey; categoryKey: MenuKey },
    file: File,
    imageType: 'input' | 'result',
    imageNumber: number
  ) => {
    const uploadKey = `${treatment.key}_${imageType}_${imageNumber}`;

    try {
      setUploading(prev => ({ ...prev, [uploadKey]: true }));
      setUploadProgress(prev => ({ ...prev, [uploadKey]: 0 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Converting image...' }));

      // Convert file to base64
      const imageData = await fileToBase64(file);

      setUploadProgress(prev => ({ ...prev, [uploadKey]: 50 }));
      setUploadStatus(prev => ({ ...prev, [uploadKey]: 'Uploading to server...' }));

      // Upload to serverless function
      const response = await fetch('/.netlify/functions/upload-images', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          treatmentKey: treatment.key,
          category: treatment.categoryKey,
          imageType,
          imageNumber,
          imageData,
          fileName: file.name,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setUploadProgress(prev => ({ ...prev, [uploadKey]: 100 }));
        setUploadStatus(prev => ({
          ...prev,
          [uploadKey]: 'Uploaded to Cloudinary! ✅',
        }));

        // Store Cloudinary URL for persistence
        const previewKey = `${treatment.key}_${imageType}`;

        setCloudinaryUrls(prev => {
          const newUrls = [...(prev[previewKey] || []), result.filePath];
          const updatedState = { ...prev, [previewKey]: newUrls };

          // Save to localStorage for persistence
          localStorage.setItem('cloudinaryUrls', JSON.stringify(updatedState));

          return updatedState;
        });

        // Clear the file input
        if (fileInputRefs.current[uploadKey]) {
          fileInputRefs.current[uploadKey]!.value = '';
        }
      } else {
        throw new Error(result.error || 'Upload failed');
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

  // Handle file upload
  const handleFileUpload = async (
    treatment: { key: MenuKey; categoryKey: MenuKey },
    files: FileList,
    imageType: 'input' | 'result'
  ) => {
    const fileArray = Array.from(files);
    const previewKey = `${treatment.key}_${imageType}`;

    // Create previews for all selected files
    const previews: string[] = [];
    for (const file of fileArray) {
      const preview = await fileToBase64(file);
      previews.push(`data:image/${file.type.split('/')[1]};base64,${preview}`);
    }
    setImagePreviews(prev => ({ ...prev, [previewKey]: previews }));

    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      await uploadImage(treatment, file, imageType, i + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-content">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif text-gray-800 mb-4">
              Bildverwaltung für Landing Pages
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Verwalten Sie Hero-Bilder für alle Level 2 und Level 3 Behandlungsseiten.
            </p>
          </div>

          {/* Image Requirements */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">📋 Bildanforderungen</h2>
            <div className="text-blue-800 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="font-medium mb-2">Eingabebild:</div>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• 600x600 Pixel (PNG/JPG)</li>
                    <li>• Aus Midjourney oder bereits vorhanden</li>
                    <li>• Weißer Hintergrund (wird später entfernt)</li>
                    <li>• Gesicht und Oberkörper sichtbar</li>
                    <li>• Professionelle Qualität</li>
                  </ul>
                </div>
                <div>
                  <div className="font-medium mb-2">Ergebnisbild:</div>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• 600x600 Pixel (WebP)</li>
                    <li>• Hintergrund entfernt</li>
                    <li>• In WebP konvertiert</li>
                    <li>• Markierungen (via ProCreate App)</li>
                    <li>• Gesicht und Oberkörper sichtbar</li>
                    <li>• Professionelle Qualität</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Treatments Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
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
                    <tr key={treatment.key} className="hover:bg-gray-50">
                      {/* Input Image */}
                      <td className="px-4 py-4">
                        <div className="space-y-3">
                          {/* Image Preview Area */}
                          <div className="w-full h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                            {(() => {
                              const cloudinaryKey = `${treatment.key}_input`;
                              const hasCloudinary =
                                cloudinaryUrls[cloudinaryKey] &&
                                cloudinaryUrls[cloudinaryKey].length > 0;
                              const hasLocal =
                                imagePreviews[cloudinaryKey] &&
                                imagePreviews[cloudinaryKey].length > 0;
                              console.log(`🔍 Render debug for ${treatment.key}_input:`, {
                                cloudinaryKey,
                                hasCloudinary,
                                hasLocal,
                                cloudinaryUrls: cloudinaryUrls[cloudinaryKey],
                                imagePreviews: imagePreviews[cloudinaryKey],
                                fullCloudinaryUrls: cloudinaryUrls,
                              });
                              return hasCloudinary || hasLocal;
                            })() ? (
                              <div className="flex gap-2 flex-wrap justify-center">
                                {/* Show Cloudinary URLs first (persistent) */}
                                {cloudinaryUrls[`${treatment.key}_input`]?.map((url, index) => (
                                  <img
                                    key={`cloudinary-${index}`}
                                    src={url}
                                    alt={`Eingabebild ${index + 1} (Cloudinary)`}
                                    className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                  />
                                ))}
                                {/* Show local previews if no Cloudinary URLs */}
                                {(!cloudinaryUrls[`${treatment.key}_input`] ||
                                  cloudinaryUrls[`${treatment.key}_input`].length === 0) &&
                                  imagePreviews[`${treatment.key}_input`]?.map((preview, index) => (
                                    <img
                                      key={`local-${index}`}
                                      src={preview}
                                      alt={`Eingabebild ${index + 1} (Local)`}
                                      className="w-72 h-72 object-cover rounded border-2 border-gray-300"
                                    />
                                  ))}
                              </div>
                            ) : (
                              <div className="text-center text-gray-500">
                                <div className="text-2xl mb-2">📷</div>
                                <div className="text-xs">Eingabebild</div>
                              </div>
                            )}
                          </div>

                          {/* Upload Button */}
                          <input
                            ref={el => {
                              fileInputRefs.current[`${treatment.key}_input`] = el;
                            }}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            multiple
                            disabled={uploading[`${treatment.key}_input`]}
                            className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100 disabled:opacity-50"
                            onChange={e => {
                              const files = e.target.files;
                              if (files && files.length > 0) {
                                handleFileUpload(treatment, files, 'input');
                              }
                            }}
                          />
                          <div className="text-xs text-gray-400">
                            Originalbilder (PNG/JPG) - Mehrere Dateien möglich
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
                                ) : uploadStatus[`${treatment.key}_input`].includes('failed') ? (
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
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium text-gray-900">{treatment.name}</div>
                        <div className="text-xs text-gray-500 mt-1">{treatment.category}</div>
                        <div className="text-xs text-gray-400 font-mono mt-1">{treatment.key}</div>
                      </td>

                      {/* Arrow between input and treatment */}
                      <td className="px-2 py-4 w-16">
                        <div className="flex items-center justify-center h-full">
                          <div className="text-2xl text-blue-500">→</div>
                        </div>
                      </td>

                      {/* Result Image */}
                      <td className="px-4 py-4">
                        <div className="space-y-3">
                          {/* Image Preview Area */}
                          <div className="w-full h-80 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                            {(() => {
                              const cloudinaryKey = `${treatment.key}_result`;
                              const hasCloudinary =
                                cloudinaryUrls[cloudinaryKey] &&
                                cloudinaryUrls[cloudinaryKey].length > 0;
                              const hasLocal =
                                imagePreviews[cloudinaryKey] &&
                                imagePreviews[cloudinaryKey].length > 0;
                              console.log(`Debug for ${treatment.key}_result:`, {
                                cloudinaryKey,
                                hasCloudinary,
                                hasLocal,
                                cloudinaryUrls: cloudinaryUrls[cloudinaryKey],
                                imagePreviews: imagePreviews[cloudinaryKey],
                              });
                              return hasCloudinary || hasLocal;
                            })() ? (
                              <div className="flex gap-2 flex-wrap justify-center">
                                {/* Show Cloudinary URLs first (persistent) */}
                                {cloudinaryUrls[`${treatment.key}_result`]?.map((url, index) => (
                                  <img
                                    key={`cloudinary-${index}`}
                                    src={url}
                                    alt={`Ergebnisbild ${index + 1} (Cloudinary)`}
                                    className="w-72 h-72 object-cover rounded border-2 border-green-300"
                                  />
                                ))}
                                {/* Show local previews if no Cloudinary URLs */}
                                {(!cloudinaryUrls[`${treatment.key}_result`] ||
                                  cloudinaryUrls[`${treatment.key}_result`].length === 0) &&
                                  imagePreviews[`${treatment.key}_result`]?.map(
                                    (preview, index) => (
                                      <img
                                        key={`local-${index}`}
                                        src={preview}
                                        alt={`Ergebnisbild ${index + 1} (Local)`}
                                        className="w-72 h-72 object-cover rounded border-2 border-gray-300"
                                      />
                                    )
                                  )}
                              </div>
                            ) : (
                              <div className="text-center text-gray-500">
                                <div className="text-2xl mb-2">✨</div>
                                <div className="text-xs">Ergebnisbild</div>
                              </div>
                            )}
                          </div>

                          {/* Upload Button */}
                          <input
                            ref={el => {
                              fileInputRefs.current[`${treatment.key}_result`] = el;
                            }}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            multiple
                            disabled={uploading[`${treatment.key}_result`]}
                            className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100 disabled:opacity-50"
                            onChange={e => {
                              const files = e.target.files;
                              if (files && files.length > 0) {
                                handleFileUpload(treatment, files, 'result');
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
                                ) : uploadStatus[`${treatment.key}_result`].includes('failed') ? (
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

                          {/* Expected Filename */}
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
    </div>
  );
}

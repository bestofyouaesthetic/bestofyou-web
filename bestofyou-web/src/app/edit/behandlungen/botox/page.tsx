'use client';

import React, { useState, useEffect } from 'react';
import { getPageData, PageData } from '@/types/page-data';
import ImageUploadModal from '@/components/ImageUploadModal';

// Valid UUID for access - read from environment variables
const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

export default function BotoxEditPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [isEditing, setIsEditing] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // Check authentication and load page data
  useEffect(() => {
    const initializePage = async () => {
      // Check URL for valid UUID on page load
      const urlParams = new URLSearchParams(window.location.search);
      const uuid = urlParams.get('uuid');

      if (uuid === VALID_UUID) {
        setIsAuthenticated(true);
        // Load page data from Cloudinary
        await loadPageData();
      } else {
        setIsAuthenticated(false);
        // Load mock data for non-authenticated users
        const data = await getPageData('treatment_page_botox');
        setPageData(data);
      }
    };

    initializePage();
  }, []);

  const handlePreview = () => {
    // Open the actual page in a new tab
    window.open('/de/behandlungen/botox/', '_blank');
  };

  const getPreviewUrl = () => {
    return '/de/behandlungen/botox/';
  };

  const handleInputChange = (field: string, value: string) => {
    if (pageData) {
      if (field === 'image') {
        setPageData({
          ...pageData,
          heroSection: {
            ...pageData.heroSection,
            image: {
              ...pageData.heroSection.image,
              src: value,
            },
          },
        });
      } else {
        setPageData({
          ...pageData,
          heroSection: {
            ...pageData.heroSection,
            [field]: value,
          },
        });
      }
    }
  };

  const handleImageAltChange = (value: string) => {
    if (pageData) {
      setPageData({
        ...pageData,
        heroSection: {
          ...pageData.heroSection,
          image: {
            ...pageData.heroSection.image,
            alt: value,
          },
        },
      });
    }
  };

  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  const handleUploadSuccess = (newImageUrl: string) => {
    if (pageData) {
      setPageData({
        ...pageData,
        heroSection: {
          ...pageData.heroSection,
          image: {
            ...pageData.heroSection.image,
            src: newImageUrl,
          },
        },
      });
    }
    setShowUploadModal(false);
  };

  const getApiBaseUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const apiBaseUrl = urlParams.get('apiBaseUrl');
    return apiBaseUrl || window.location.origin;
  };

  const loadPageData = async () => {
    setIsLoading(true);
    try {
      const baseUrl = getApiBaseUrl();
      const response = await fetch(
        `${baseUrl}/.netlify/functions/load-page-data?uuid=` +
          VALID_UUID +
          '&path=behandlungen/botox/page-data.json'
      );
      if (response.ok) {
        const data = await response.json();
        setPageData(data);
      } else {
        // Fallback to mock data if Cloudinary data doesn't exist
        const data = await getPageData('treatment_page_botox');
        setPageData(data);
      }
    } catch (error) {
      console.error('Error loading page data:', error);
      // Fallback to mock data on error
      const data = await getPageData('treatment_page_botox');
      setPageData(data);
    } finally {
      setIsLoading(false);
    }
  };

  const savePageData = async () => {
    if (!pageData) return;

    setIsSaving(true);
    setSaveMessage('');

    try {
      const baseUrl = getApiBaseUrl();
      const response = await fetch(`${baseUrl}/.netlify/functions/save-page-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uuid: VALID_UUID,
          path: 'behandlungen/botox/page-data.json',
          data: pageData,
        }),
      });

      if (response.ok) {
        setSaveMessage('Page data saved successfully!');
        setTimeout(() => setSaveMessage(''), 3000);
      } else {
        setSaveMessage('Error saving page data');
        setTimeout(() => setSaveMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error saving page data:', error);
      setSaveMessage('Error saving page data');
      setTimeout(() => setSaveMessage(''), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  // Show loading state while page data is being fetched
  if (!pageData) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {/* Edit pages should not be indexed by search engines */}
      <head>
        <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
      </head>

      {/* Route Indicator - Compact header */}
      <div className="bg-blue-50 border-b border-blue-200 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-blue-900">
                Editing: <span className="font-mono text-blue-700">/de/behandlungen/botox/</span>
              </h1>
              <p className="text-sm text-blue-600">Page data editor for Botox treatment page</p>
            </div>
            {isAuthenticated && (
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {isEditing ? 'Show JSON' : 'Hide JSON'}
                </button>
                <button
                  onClick={handlePreview}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Open in New Tab
                </button>
                <button
                  onClick={loadPageData}
                  disabled={isLoading}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 disabled:opacity-50"
                >
                  {isLoading ? 'Loading...' : 'Load'}
                </button>
                <button
                  onClick={savePageData}
                  disabled={isSaving || !isEditing}
                  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Save Message */}
      {saveMessage && (
        <div className="max-w-4xl mx-auto px-4 mb-4">
          <div
            className={`p-3 rounded-md ${
              saveMessage.includes('successfully')
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-red-100 text-red-800 border border-red-200'
            }`}
          >
            {saveMessage}
          </div>
        </div>
      )}

      {/* Edit Controls */}
      {isAuthenticated && isEditing && (
        <div className="bg-gray-50 p-4 mb-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {/* Hero Section Group */}
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <h3 className="text-lg font-semibold text-gray-800">Hero Section</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category Badge
                    </label>
                    <input
                      type="text"
                      value={pageData.heroSection.categoryBadge}
                      onChange={e => handleInputChange('categoryBadge', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Botox ®"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                      type="text"
                      value={pageData.heroSection.title}
                      onChange={e => handleInputChange('title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Botox® Behandlungen in Bonn"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea
                      value={pageData.heroSection.description}
                      onChange={e => handleInputChange('description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter the hero section description..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Image Alt Text
                    </label>
                    <input
                      type="text"
                      value={pageData.heroSection.image.alt}
                      onChange={e => handleImageAltChange(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Botox® Behandlungen in Bonn - Best of You Ästhetik"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Image URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={pageData.heroSection.image.src}
                        onChange={e => handleInputChange('image', e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://res.cloudinary.com/..."
                      />
                      <button
                        onClick={handleUploadClick}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        Upload
                      </button>
                    </div>

                    {/* Image Preview */}
                    {pageData.heroSection.image.src && (
                      <div className="mt-3">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Image Preview
                        </label>
                        <div className="relative inline-block">
                          <img
                            src={pageData.heroSection.image.src}
                            alt={pageData.heroSection.image.alt || 'Preview'}
                            className="max-w-xs max-h-48 object-cover rounded-lg border border-gray-200 shadow-sm"
                            onError={e => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const parent = target.parentElement;
                              if (parent) {
                                parent.innerHTML = `
                                  <div class="max-w-xs max-h-48 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center p-4">
                                    <div class="text-center text-gray-500">
                                      <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                      </svg>
                                      <p class="text-sm">Image not found</p>
                                    </div>
                                  </div>
                                `;
                              }
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          Alt text: {pageData.heroSection.image.alt || 'No alt text'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page Data Display - Secondary */}
      {!isEditing && (
        <div className="max-w-4xl mx-auto p-6">
          <h3 className="text-lg font-semibold mb-4">Current Page Data (JSON)</h3>
          <div className="bg-white p-4 rounded-lg border">
            <pre className="text-sm text-gray-700 whitespace-pre-wrap">
              {JSON.stringify(pageData, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* Live Preview */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-dashed border-green-300 rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <h3 className="text-lg font-semibold text-green-800">Live Preview</h3>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
              Real-time
            </span>
          </div>
          <p className="text-sm text-green-600">
            This is how the page appears to visitors. Changes made above will be reflected here.
          </p>
        </div>

        <div className="relative bg-white rounded-lg border-2 border-green-200 overflow-hidden shadow-xl">
          {/* Preview indicator overlay */}
          <div className="absolute top-2 right-2 z-10 bg-green-600 text-white text-xs px-2 py-1 rounded-full shadow-lg">
            PREVIEW
          </div>

          <iframe
            src={getPreviewUrl()}
            className="w-full h-[800px] border-0"
            title="Page Preview"
            sandbox="allow-same-origin allow-scripts"
          />
        </div>
      </div>

      {/* Image Upload Modal */}
      {showUploadModal && pageData && (
        <ImageUploadModal
          isOpen={showUploadModal}
          onClose={() => setShowUploadModal(false)}
          onUploadSuccess={handleUploadSuccess}
          targetUrl={pageData.heroSection.image.src}
        />
      )}
    </>
  );
}

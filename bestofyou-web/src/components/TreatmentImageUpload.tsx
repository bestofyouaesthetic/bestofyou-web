'use client';

import React, { useState, useEffect } from 'react';

interface TreatmentImageUploadProps {
  treatmentKey: string;
  expectedFileName: string;
  currentImageUrl?: string;
  onImageUpdate?: (newUrl: string) => void;
}

export default function TreatmentImageUpload({
  treatmentKey,
  expectedFileName,
  currentImageUrl,
  onImageUpdate,
}: TreatmentImageUploadProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  // Valid UUID for access - read from environment variables
  const VALID_UUID = process.env.NEXT_PUBLIC_IMAGE_MANAGEMENT_UUID;

  // Check URL for valid UUID on page load
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');

    if (uuid === VALID_UUID) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, [VALID_UUID]);

  // Handle file selection
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  // Get upload URL
  const getUploadUrl = () => {
    // Check for URL parameter first (for testing different environments)
    const urlParams = new URLSearchParams(window.location.search);
    const customUrl = urlParams.get('uploadUrl');

    if (customUrl) {
      console.log('Using custom upload URL from query param:', customUrl);
      return customUrl;
    }

    // Check environment variable
    if (process.env.NEXT_PUBLIC_UPLOAD_URL) {
      console.log(
        'Using upload URL from environment variable:',
        process.env.NEXT_PUBLIC_UPLOAD_URL
      );
      return process.env.NEXT_PUBLIC_UPLOAD_URL;
    }

    // Default to current origin
    const defaultUrl = `${window.location.origin}/.netlify/functions/upload-images`;
    console.log('Using default upload URL:', defaultUrl);
    return defaultUrl;
  };

  // Handle image upload
  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadStatus('Uploading...');

    try {
      // Convert file to base64
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;
        const base64 = base64Data.split(',')[1];

        // Upload to serverless function
        const uploadUrl = getUploadUrl();
        const requestBody = {
          treatmentKey: treatmentKey,
          category: 'botox', // For Botox page
          imageData: base64,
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

        if (response.ok) {
          const result = await response.json();
          console.log('✅ Upload successful:', result);
          setUploadStatus('Uploaded to Cloudinary!');

          // Update the image URL if callback provided
          if (onImageUpdate && result.url) {
            onImageUpdate(result.url);
          }
        } else {
          const errorText = await response.text();
          console.error('❌ Upload failed:', errorText);
          setUploadStatus(`Upload failed: ${errorText}`);
        }
      };

      reader.readAsDataURL(selectedFile);
    } catch (error) {
      console.error('❌ Upload error:', error);
      setUploadStatus(`Upload error: ${error}`);
    } finally {
      setIsUploading(false);
    }
  };

  // If not authenticated, don't render anything
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300 mb-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        🖼️ Image Upload for {treatmentKey}
      </h3>

      <div className="space-y-4">
        {/* Current Image Display */}
        {currentImageUrl && (
          <div className="flex items-center space-x-4">
            <img
              src={currentImageUrl}
              alt={`Current ${treatmentKey} image`}
              className="w-20 h-20 object-cover rounded"
            />
            <div>
              <p className="text-sm text-gray-600">Current Image:</p>
              <p className="text-xs text-gray-500 truncate max-w-xs">{currentImageUrl}</p>
            </div>
          </div>
        )}

        {/* File Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select New Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <p className="text-xs text-gray-500 mt-1">
            Image (PNG/JPG/WebP) - will be automatically converted to WebP
          </p>
        </div>

        {/* Preview */}
        {previewUrl && (
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
            <img src={previewUrl} alt="Preview" className="w-32 h-32 object-cover rounded border" />
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!selectedFile || isUploading}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isUploading ? 'Uploading...' : 'Upload Image'}
        </button>

        {/* Status */}
        {uploadStatus && (
          <div
            className={`text-sm ${uploadStatus.includes('successful') || uploadStatus.includes('Uploaded') ? 'text-green-600' : 'text-red-600'}`}
          >
            {uploadStatus}
          </div>
        )}

        {/* Expected Filename */}
        <div className="text-xs text-gray-500">Expected filename: {expectedFileName}</div>
      </div>
    </div>
  );
}

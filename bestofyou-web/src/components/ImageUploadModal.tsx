'use client';

import React, { useState, useRef } from 'react';

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (imageUrl: string) => void;
  targetUrl: string;
}

export default function ImageUploadModal({
  isOpen,
  onClose,
  onUploadSuccess,
  targetUrl,
}: ImageUploadModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Bitte wählen Sie eine gültige Bilddatei aus.');
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Die Datei ist zu groß. Maximale Größe: 10MB');
        return;
      }

      setSelectedFile(file);
      setError(null);

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Bitte wählen Sie eine gültige Bilddatei aus.');
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Die Datei ist zu groß. Maximale Größe: 10MB');
        return;
      }

      setSelectedFile(file);
      setError(null);

      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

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

  const getUploadUrl = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const uuid = urlParams.get('uuid');
    const apiBaseUrl = urlParams.get('apiBaseUrl');

    if (!uuid) {
      throw new Error('UUID fehlt');
    }

    // Use custom API base URL if provided, otherwise use current domain
    const baseUrl = apiBaseUrl || window.location.origin;
    const functionUrl = `${baseUrl}/.netlify/functions/upload-image`;
    return `${functionUrl}?uuid=${uuid}`;
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      // Convert file to base64
      const base64Data = await fileToBase64(selectedFile);

      // Get upload URL
      const uploadUrl = getUploadUrl();

      // Extract parameters from targetUrl
      const extractParamsFromTargetUrl = (url: string) => {
        try {
          const urlObj = new URL(url);
          const pathParts = urlObj.pathname.split('/').filter(part => part);

          // Extract folder path from Cloudinary URL
          // Example: https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp
          // Path parts: ['image', 'upload', 'behandlungen', 'botox', 'botox.webp']
          // Find 'upload' index and take everything after it
          const uploadIndex = pathParts.findIndex(part => part === 'upload');
          const folderParts =
            uploadIndex !== -1 ? pathParts.slice(uploadIndex + 1) : pathParts.slice(2);
          const fileName = folderParts.pop(); // Remove filename
          const folderPath = folderParts.join('/'); // Join remaining parts

          // Extract public ID from filename (remove extension)
          const publicId = fileName?.replace(/\.[^/.]+$/, '') || 'image';

          return {
            folderPath,
            publicId,
            fileName: publicId,
          };
        } catch (error) {
          console.error('Error parsing target URL:', error);
          // Fallback to simple extraction
          const fileName =
            targetUrl
              .split('/')
              .pop()
              ?.replace(/\.[^/.]+$/, '') || 'image';
          return {
            folderPath: 'uploads',
            publicId: fileName,
            fileName: fileName,
          };
        }
      };

      const {
        folderPath,
        publicId,
        fileName: extractedFileName,
      } = extractParamsFromTargetUrl(targetUrl);

      // Prepare upload data for new function
      const uploadData = {
        imageData: base64Data,
        fileName: extractedFileName,
        folderPath,
        publicId,
        quality: 85,
      };

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to Netlify function
      const response = await fetch(uploadUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(uploadData),
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload fehlgeschlagen');
      }

      const result = await response.json();

      // Call success callback with the new image URL
      onUploadSuccess(result.imageUrl || targetUrl);

      // Close modal after successful upload
      setTimeout(() => {
        onClose();
        resetModal();
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload fehlgeschlagen');
      setUploadProgress(0);
    } finally {
      setUploading(false);
    }
  };

  const resetModal = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setUploading(false);
    setUploadProgress(0);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    if (!uploading) {
      onClose();
      resetModal();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-gray-800">Bild hochladen</h2>
          <button
            onClick={handleClose}
            disabled={uploading}
            className="text-gray-400 hover:text-gray-600 disabled:opacity-50"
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

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Target URL Info */}
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600 break-all">
              <strong>Ziel:</strong>
              <br />
              {targetUrl}
            </p>
          </div>

          {/* File Drop Zone */}
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileSelect}
              className="hidden"
            />

            {previewUrl ? (
              <div className="space-y-4">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-h-48 mx-auto rounded-lg shadow-sm"
                />
                <p className="text-sm text-gray-600">{selectedFile?.name}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <svg
                  className="w-12 h-12 mx-auto text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <div>
                  <p className="text-gray-600">Klicken Sie hier oder ziehen Sie ein Bild hinein</p>
                  <p className="text-sm text-gray-400 mt-1">PNG, JPG, WEBP bis 10MB</p>
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Upload Progress */}
          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Success Message */}
          {uploadProgress === 100 && !error && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <p className="text-sm text-green-600">✅ Bild erfolgreich hochgeladen!</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t bg-gray-50">
          <button
            onClick={handleClose}
            disabled={uploading}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50"
          >
            Abbrechen
          </button>
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : 'Hochladen'}
          </button>
        </div>
      </div>
    </div>
  );
}

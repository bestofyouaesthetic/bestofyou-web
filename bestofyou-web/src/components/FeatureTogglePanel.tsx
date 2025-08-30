'use client';

import React, { useState, useEffect } from 'react';
import { FeaturesState, defaultFeatures } from '@/config/features';

interface FeatureTogglePanelProps {
  isVisible: boolean;
}

export default function FeatureTogglePanel({ isVisible }: FeatureTogglePanelProps) {
  const [features, setFeatures] = useState<FeaturesState>(defaultFeatures);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load current features on mount
    setFeatures(defaultFeatures);
  }, []);

  const toggleFeature = (featureId: string) => {
    setFeatures(prev => ({
      ...prev,
      [featureId]: {
        ...prev[featureId],
        enabled: !prev[featureId].enabled,
      },
    }));
  };

  const saveFeatures = () => {
    // Save to localStorage
    localStorage.setItem('feature-toggles', JSON.stringify(features));

    // Show success message
    alert('Features saved successfully! Changes will persist across page reloads.');

    // Close the panel
    setIsOpen(false);
  };

  const resetFeatures = () => {
    setFeatures(defaultFeatures);
  };

  const resetToEnvironmentDefaults = () => {
    // Clear localStorage and reload to get environment variable defaults
    localStorage.removeItem('feature-toggles');
    window.location.reload();
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Toggle Button - Hidden in top-right corner */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 bg-gray-800 text-white p-2 rounded-full opacity-20 hover:opacity-100 transition-opacity"
        title="Feature Toggles"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Feature Toggles</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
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

              <div className="space-y-4">
                {Object.entries(features).map(([key, feature]) => (
                  <div key={key} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{feature.name}</h3>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={feature.enabled}
                          onChange={() => toggleFeature(key)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                    <div className="text-xs text-gray-500">
                      <div>Modal: {feature.showModal ? 'Yes' : 'No'}</div>
                      <div>Fallback: {feature.fallbackUrl || 'None'}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                <button
                  onClick={saveFeatures}
                  className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={resetFeatures}
                  className="bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={resetToEnvironmentDefaults}
                  className="bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Env Defaults
                </button>
              </div>

              <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm text-gray-700 mb-2">Environment Variables:</h4>
                <div className="text-xs text-gray-600 space-y-1">
                  <div>NEXT_PUBLIC_FEATURE_PRICES_ENABLED=true/false</div>
                  <div>NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED=true/false</div>
                  <div>NEXT_PUBLIC_FEATURE_PRICES_MESSAGE=&quot;Custom message&quot;</div>
                  <div>NEXT_PUBLIC_FEATURE_APPOINTMENT_MESSAGE=&quot;Custom message&quot;</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

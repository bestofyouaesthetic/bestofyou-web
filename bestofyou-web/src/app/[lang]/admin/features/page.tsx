'use client';

import { useState, useEffect, useCallback } from 'react';
import { defaultFeatures, FeaturesState } from '@/config/features';

// Basic authentication - encrypted password for "boy@2025"
const ADMIN_PASSWORD = 'Ym95QDIwMjU='; // Base64 encoded "boy@2025"

export default function AdminFeaturesPage() {
  const [features, setFeatures] = useState<FeaturesState>(defaultFeatures);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const loadFeatures = useCallback(() => {
    try {
      const savedFeatures = localStorage.getItem('feature-toggles');
      if (savedFeatures) {
        const parsed = JSON.parse(savedFeatures);
        setFeatures(parsed);
      }
    } catch (error) {
      console.warn('Failed to load saved feature preferences:', error);
    }
  }, []);

  const promptPassword = useCallback(() => {
    const password = prompt('Enter admin password:');

    if (password === atob(ADMIN_PASSWORD)) {
      setIsAuthenticated(true);
      localStorage.setItem('admin-auth', 'true');
      loadFeatures();
    } else if (password !== null) {
      // Only show error if user actually entered something (not cancelled)
      alert('Invalid password');
      promptPassword(); // Retry
    }
  }, [loadFeatures]);

  useEffect(() => {
    // Check if already authenticated
    const auth = localStorage.getItem('admin-auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadFeatures();
    } else {
      // Prompt for password on first visit
      promptPassword();
    }
  }, [loadFeatures, promptPassword]);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin-auth');
    promptPassword(); // Prompt for password again
  };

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
  };

  const resetFeatures = () => {
    setFeatures(defaultFeatures);
    localStorage.removeItem('feature-toggles');
    alert('Features reset to defaults!');
  };

  const resetToEnvironmentDefaults = () => {
    localStorage.removeItem('feature-toggles');
    window.location.reload();
  };

  // Show loading while checking authentication
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Admin Access</h2>
            <p className="mt-2 text-center text-sm text-gray-600">Checking authentication...</p>
          </div>
        </div>
      </div>
    );
  }

  // Main Admin Interface
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header with Logout */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Feature Management</h1>
            <p className="text-gray-600">
              Control which features are enabled or disabled for all users.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Feature Toggles */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Feature Toggles</h2>
          <p className="text-gray-600 mb-4">
            Toggle features on/off for all users. Contact feature is always enabled and links to the
            impressum page.
          </p>

          <div className="space-y-4">
            {Object.entries(features).map(([key, feature]) => (
              <div key={key} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-medium text-gray-900">{feature.name}</h3>
                      <span
                        className={`px-2 py-1 text-xs rounded-full ${
                          feature.enabled
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {feature.enabled ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                    <p className="text-gray-600 mt-1">{feature.description}</p>

                    <div className="mt-2 text-sm text-gray-500">
                      <div>Modal: {feature.showModal ? 'Yes' : 'No'}</div>
                      {feature.modalTitle && <div>Modal Title: {feature.modalTitle}</div>}
                      {feature.modalMessage && <div>Modal Message: {feature.modalMessage}</div>}
                      {feature.fallbackUrl && <div>Fallback URL: {feature.fallbackUrl}</div>}
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={feature.enabled}
                      onChange={() => toggleFeature(key)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={saveFeatures}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Save Changes
            </button>

            <button
              onClick={resetFeatures}
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Reset to Defaults
            </button>

            <button
              onClick={resetToEnvironmentDefaults}
              className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Reset to Env Defaults
            </button>
          </div>
        </div>

        {/* Environment Variables Info */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Environment Variables</h2>
          <p className="text-gray-600 mb-3">
            Set these environment variables in your hosting platform to control features globally:
          </p>

          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="text-sm font-mono text-gray-800 space-y-2">
              <div>NEXT_PUBLIC_FEATURE_PRICES_ENABLED=true/false</div>
              <div>NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED=true/false</div>
              <div>NEXT_PUBLIC_FEATURE_PRICES_MESSAGE=&quot;Custom message&quot;</div>
              <div>NEXT_PUBLIC_FEATURE_APPOINTMENT_MESSAGE=&quot;Custom message&quot;</div>
            </div>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            <strong>Note:</strong> Environment variables override localStorage settings and apply to
            all users worldwide. Contact feature is always enabled and not controlled by environment
            variables.
          </p>
        </div>
      </div>
    </div>
  );
}

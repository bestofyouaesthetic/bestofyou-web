import React from 'react';
import Logo from '@/components/Logo';
import CTAButton from '@/components/CTAButton';
import Shield from '@/components/Shield';

export default function StorybookPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Logo Component Storybook</h1>

        {/* Logo Variants */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Variants</h2>
          <p className="text-sm text-gray-600 mb-4">
            Different logo variants for various use cases.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Horizontal variant */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Horizontal - Titles left, SVG right
              </h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <Logo variant="horizontal" />
              </div>
            </div>

            {/* Vertical variant */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Vertical - SVG top, titles below
              </h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <Logo variant="vertical" />
              </div>
            </div>
          </div>
        </div>

        {/* Shield Component */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Shield Component</h2>
          <p className="text-sm text-gray-600 mb-4">
            Physical shield designs for clinic elevator and street entry.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Elevator Shield</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <Shield variant="elevator" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Street Entry Shield</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <Shield variant="street" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Usage Examples</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Shield variant="elevator" />
<Shield variant="street" />`}
              </pre>
            </div>
          </div>
        </div>

        {/* CTA Button Component */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">CTA Button Component</h2>
          <p className="text-sm text-gray-600 mb-4">
            Reusable call-to-action button with consistent styling.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Primary CTA Button (Gray)</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <CTAButton href="/de/behandlungen">
                  BEHANDLUNGEN
                </CTAButton>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Secondary CTA Button (Gold)</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <CTAButton href="/de/termin-buchen" variant="secondary">
                  TERMIN BUCHEN
                </CTAButton>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Full Width Button</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <CTAButton href="/de/termin-buchen" variant="secondary" fullWidth>
                  TERMIN BUCHEN
                </CTAButton>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Usage Examples</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<CTAButton href="/de/behandlungen">
  BEHANDLUNGEN
</CTAButton>

<CTAButton href="/de/termin-buchen" variant="secondary">
  TERMIN BUCHEN
</CTAButton>

<CTAButton href="/de/termin-buchen" variant="secondary" fullWidth>
  TERMIN BUCHEN
</CTAButton>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Usage Examples</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Horizontal Logo</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Logo variant="horizontal" />`}
              </pre>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Vertical Logo</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Logo variant="vertical" />`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

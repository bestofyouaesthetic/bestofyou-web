import React from 'react';
import Logo from '@/components/Logo';
import Accordion from '@/components/Accordion';

export default function LogoComponentPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Logo Component</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Variants</h2>
          <p className="text-sm text-gray-600 mb-4">
            Different logo variants for various use cases.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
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

          <Accordion title="Usage Examples">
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
          </Accordion>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import Logo from '@/components/Logo';

export default function StorybookPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Logo Component Storybook</h1>
        
        {/* Horizontal Variant */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Horizontal Variant (Default)</h2>
          <p className="text-gray-600 mb-6">Logo with titles to the left of the SVG, as used in the header.</p>
          
          <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
            <Logo lang="de" variant="horizontal" />
          </div>
        </div>

        {/* Vertical Variant */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Vertical Variant</h2>
          <p className="text-gray-600 mb-6">Logo with titles below the SVG.</p>
          
          <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
            <Logo lang="de" variant="vertical" />
          </div>
        </div>

        {/* Alignment Examples */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Alignment Examples</h2>
          <p className="text-gray-600 mb-6">Different alignment options for the horizontal variant.</p>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Left Aligned (Default)</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="left" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Center Aligned</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="center" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Right Aligned</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="right" />
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Variant with Different Alignments */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Vertical Variant Alignments</h2>
          <p className="text-gray-600 mb-6">Different alignment options for the vertical variant.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Left Aligned</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="vertical" align="left" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Center Aligned</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="vertical" align="center" />
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Right Aligned</h3>
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                <Logo lang="de" variant="vertical" align="right" />
              </div>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Usage Examples</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Header Usage (Horizontal)</h3>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`<Logo lang="de" variant="horizontal" align="left" />`}
              </pre>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Footer Usage (Vertical)</h3>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`<Logo lang="de" variant="vertical" align="center" />`}
              </pre>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Centered Display (Horizontal)</h3>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`<Logo lang="de" variant="horizontal" align="center" />`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 
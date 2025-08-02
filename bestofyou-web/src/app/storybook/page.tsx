import React from 'react';
import Logo from '@/components/Logo';
import Breadcrumb from '@/components/Breadcrumb';
import { DaysCountdown } from '@/components/DaysCountdown';

export default function StorybookPage() {
  const breadcrumbPath = [
    { name: 'Home', href: '/de' },
    { name: 'Storybook', href: '/storybook' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Component Storybook</h1>

        {/* Logo Component */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Component</h2>
          <p className="text-sm text-gray-600 mb-4">Logo with different variants and alignments.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Horizontal Variant</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Logo lang="de" variant="horizontal" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Vertical Variant</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Logo lang="de" variant="vertical" />
              </div>
            </div>
          </div>
        </div>

        {/* Breadcrumb Component */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Breadcrumb Component</h2>
          <p className="text-sm text-gray-600 mb-4">Navigation breadcrumb with different paths.</p>

          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Simple Path</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Breadcrumb items={breadcrumbPath} lang="de" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Complex Path</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Breadcrumb
                  items={[
                    { name: 'Home', href: '/de' },
                    { name: 'Behandlungen', href: '/de/behandlungen' },
                    { name: 'Botox', href: '/de/behandlungen/botox' },
                    { name: 'Augenbrauenlifting' },
                  ]}
                  lang="de"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Days Countdown Component */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Days Countdown Component</h2>
          <p className="text-sm text-gray-600 mb-4">
            Countdown timer with customizable target date.
          </p>

          <div className="border border-gray-200 rounded p-3 bg-gray-50">
            <DaysCountdown />
          </div>
        </div>

        {/* Logo Alignment Examples */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Logo Alignments</h2>
          <p className="text-sm text-gray-600 mb-4">
            Different alignment options for logo variants.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Left Aligned</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="left" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Center Aligned</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="center" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Right Aligned</h3>
              <div className="border border-gray-200 rounded p-3 bg-gray-50">
                <Logo lang="de" variant="horizontal" align="right" />
              </div>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Usage Examples</h2>
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Logo in Header</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Logo lang="de" variant="horizontal" align="left" />`}
              </pre>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Logo in Footer</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Logo lang="de" variant="vertical" align="center" />`}
              </pre>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Breadcrumb Navigation</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Breadcrumb items={breadcrumbPath} lang="de" />`}
              </pre>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Countdown Timer</h3>
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<DaysCountdown />`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

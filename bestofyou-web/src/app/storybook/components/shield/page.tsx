import React from 'react';
import Shield from '@/components/Shield';
import Accordion from '@/components/Accordion';

export default function ShieldComponentPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Shield Component</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Shield Component</h2>
          <p className="text-sm text-gray-600 mb-4">
            Physical shield designs for clinic elevator and street entry.
          </p>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Shield Component</h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <Shield />
              </div>
            </div>

            <Accordion title="Usage Examples">
              <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                {`<Shield />
<Shield className="custom-class" />`}
              </pre>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
}

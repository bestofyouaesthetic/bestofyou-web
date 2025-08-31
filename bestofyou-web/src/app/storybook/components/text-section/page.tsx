import React from 'react';
import TextSection from '@/components/TextSection';
import Accordion from '@/components/Accordion';

export default function TextSectionPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">TextSection Component</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">TextSection Variants</h2>
          <p className="text-sm text-gray-600 mb-4">
            A simple component for displaying centered text content with consistent styling.
          </p>

          <div className="space-y-6 mb-4">
            {/* Default variant */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Default TextSection
              </h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <TextSection
                  text="Wir sind für Sie da, wenn es um Ihre Fragen und detaillierte Informationen zu unseren Behandlungen geht. Nehmen Sie gerne Kontakt mit uns auf – vielleicht begrüßen wir Sie bald persönlich in unserer modernen Praxis im Herzen Bonns."
                />
              </div>
            </div>

            {/* Short text variant */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Short Text Content
              </h3>
              <div className="border border-gray-200 rounded p-4 bg-gray-50">
                <TextSection
                  text="Ihre Zufriedenheit steht bei uns an erster Stelle. Daher gehen unsere Experten genauestens auf Ihre Fragen und Wünsche ein."
                />
              </div>
            </div>

            {/* Custom styled variant */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Custom Background Color
              </h3>
              <div className="border border-gray-200 rounded p-4">
                <TextSection
                  text="Entdecken Sie unsere vielfältigen Möglichkeiten, Ihre Gesichtshaut und das Dekolleté wieder straff und revitalisiert wirken zu lassen."
                  className="bg-blue-50"
                />
              </div>
            </div>
          </div>

          <Accordion title="Usage Examples">
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Basic Usage</h3>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                  {`<TextSection
  text="Your text content here..."
/>`}
                </pre>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">With Custom Styling</h3>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                  {`<TextSection
  text="Your text content here..."
  className="bg-blue-50 text-blue-800"
/>`}
                </pre>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Props</h3>
                <div className="bg-gray-100 p-3 rounded text-xs">
                  <div><strong>text:</strong> string (required) - The text content to display</div>
                  <div><strong>className:</strong> string (optional) - Additional CSS classes for custom styling</div>
                </div>
              </div>
            </div>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

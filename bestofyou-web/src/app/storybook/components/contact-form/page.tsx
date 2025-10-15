import React from 'react';
import ContactForm from '@/components/ContactForm';
import Accordion from '@/components/Accordion';

export default function ContactFormPage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">ContactForm Component</h1>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Contact Form Features</h2>
          <p className="text-sm text-gray-600 mb-4">
            A comprehensive contact form with validation and Vercel API integration (German).
          </p>

          <div className="space-y-6 mb-4">
            {/* Main form */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Contact Form</h3>
              <div className="border border-gray-200 rounded p-6 bg-gray-50">
                <ContactForm lang="de" />
              </div>
            </div>
          </div>

          <Accordion title="Component Features">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">✨ Custom Validation</h3>
                <p className="text-xs text-gray-600">
                  No browser popups - custom validation with inline error messages for each field.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">📧 Vercel Integration</h3>
                <p className="text-xs text-gray-600">
                  Automatically submits to Vercel API routes with notification emails to the team.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">🌐 Language Support</h3>
                <p className="text-xs text-gray-600">Currently implemented in German only.</p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">🔄 State Management</h3>
                <p className="text-xs text-gray-600">
                  Loading states, success messages, and form reset functionality.
                </p>
              </div>
            </div>
          </Accordion>

          <Accordion title="Usage Examples">
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Basic Usage</h3>
                <pre className="bg-gray-100 p-3 rounded text-xs overflow-x-auto">
                  {`<ContactForm lang="de" />`}
                </pre>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Props</h3>
                <div className="bg-gray-100 p-3 rounded text-xs">
                  <div>
                    <strong>lang:</strong> Lang (required) - Language code (&apos;de&apos;) -
                    Currently only German is implemented
                  </div>
                </div>
              </div>
            </div>
          </Accordion>

          <Accordion title="Form Fields">
            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">📝 Required Fields</h3>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>
                    <strong>Name:</strong> Minimum 2 characters
                  </li>
                  <li>
                    <strong>E-Mail:</strong> Valid email format required
                  </li>
                  <li>
                    <strong>Nachricht:</strong> Minimum 10 characters
                  </li>
                  <li>
                    <strong>Consent:</strong> Must be checked to submit
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">📞 Optional Fields</h3>
                <ul className="text-xs text-gray-600 space-y-1">
                  <li>
                    <strong>Telefon:</strong> Optional phone number
                  </li>
                </ul>
              </div>
            </div>
          </Accordion>
        </div>
      </div>
    </div>
  );
}

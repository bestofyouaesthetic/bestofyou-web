'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ComponentItem {
  id: string;
  name: string;
  description: string;
}

interface StorybookNavigationProps {
  activeComponent: string;
  onComponentChange: (componentId: string) => void;
}

const components: ComponentItem[] = [
  {
    id: 'logo',
    name: 'Logo',
    description: 'Logo component variants',
  },
  {
    id: 'generic-header',
    name: 'Generic Header',
    description: 'Generic header component',
  },
  {
    id: 'generic-two-column-section',
    name: 'Generic Two-Column Section',
    description: 'Two-column layout with image and content',
  },
  {
    id: 'single-column-layout',
    name: 'Single Column Layout',
    description: 'Single column layout with title on top',
  },
  {
    id: 'text-section',
    name: 'Text Section',
    description: 'Centered text content component',
  },
  {
    id: 'contact-form',
    name: 'Contact Form',
    description: 'Contact form with validation',
  },
  {
    id: 'shield',
    name: 'Shield',
    description: 'Physical shield designs',
  },
  {
    id: 'cta-button',
    name: 'CTA Button',
    description: 'Call-to-action buttons',
  },
  {
    id: 'hero-section',
    name: 'Hero Section',
    description: 'Reusable hero sections',
  },
  {
    id: 'days-countdown',
    name: 'Days Countdown',
    description: 'Countdown to clinic opening',
  },
  {
    id: 'treatment-card',
    name: 'Treatment Card',
    description: 'Individual treatment card component',
  },
  {
    id: 'section-header',
    name: 'Section Header',
    description: 'Reusable section title and description',
  },
  {
    id: 'treatment-cards-section',
    name: 'Treatment Cards Section',
    description: 'Complete treatment cards section',
  },
  {
    id: 'full-width-section',
    name: 'Full Width Section',
    description: 'Full-width layout container',
  },
  {
    id: 'vip-section',
    name: 'VIP Section',
    description: 'VIP discount section with gradient background',
  },
  {
    id: 'contact-info-section',
    name: 'Contact Info Section',
    description: 'Contact details with icons and formatting',
  },
  {
    id: 'benefits-section',
    name: 'Benefits Section',
    description: 'Benefits list with icons and descriptions',
  },
  {
    id: 'vip-subscribe-form',
    name: 'VIP Subscribe Form',
    description: 'VIP list subscription form',
  },
  {
    id: 'faq-section',
    name: 'FAQ Section',
    description: 'Frequently asked questions accordion',
  },
  {
    id: 'shore-calendar',
    name: 'Shore Calendar',
    description: 'Shore calendar iframe integration',
  },
];

export default function StorybookNavigation({
  activeComponent,
  onComponentChange,
}: StorybookNavigationProps) {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen overflow-y-auto">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-lg font-semibold">Storybook</h1>
        <p className="text-sm text-gray-400 mt-1">Component Library</p>
      </div>

      <nav className="p-4">
        <div className="mb-4">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Components
          </h2>
          <ul className="space-y-1">
            {components.map(component => (
              <li key={component.id}>
                <button
                  onClick={() => onComponentChange(component.id)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 flex items-center justify-between ${
                    activeComponent === component.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <div>
                    <div className="font-medium">{component.name}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{component.description}</div>
                  </div>
                  {activeComponent === component.id && <ChevronRight className="h-4 w-4" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

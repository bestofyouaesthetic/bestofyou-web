export interface FeatureConfig {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  showModal: boolean;
  modalTitle?: string;
  modalMessage?: string;
  fallbackUrl?: string;
}

export interface FeaturesState {
  [key: string]: FeatureConfig;
}

// Default feature configurations
export const defaultFeatures: FeaturesState = {
  prices: {
    id: 'prices',
    name: 'Preise',
    description: 'Pricing information and booking',
    enabled: false,
    showModal: true,
    modalTitle: 'Preise',
    modalMessage: 'Unsere Preise werden ab September bekanntgegeben.',
    fallbackUrl: '/preise',
  },
  appointment: {
    id: 'appointment',
    name: 'Termin buchen',
    description: 'Appointment booking system',
    enabled: false,
    showModal: true,
    modalTitle: 'Termin buchen',
    modalMessage: 'Terminbuchungen werden ab September möglich sein.',
    fallbackUrl: '/fruehbucher',
  },
  contact: {
    id: 'contact',
    name: 'Kontakt',
    description: 'Contact information and legal pages',
    enabled: true,
    showModal: true,
    modalTitle: 'Kontakt',
    modalMessage: 'Kontaktinformationen werden ab September verfügbar sein.',
    fallbackUrl: '/impressum',
  },
};

// Load features from environment variables or fallback to default
export function loadFeatures(): FeaturesState {
  const features = { ...defaultFeatures };

  // Check localStorage for user-saved preferences first
  if (typeof window !== 'undefined') {
    try {
      const savedFeatures = localStorage.getItem('feature-toggles');
      if (savedFeatures) {
        const parsed = JSON.parse(savedFeatures);
        // Merge saved features with defaults
        Object.keys(parsed).forEach(key => {
          if (features[key] && typeof parsed[key] === 'object') {
            features[key] = { ...features[key], ...parsed[key] };
          }
        });
      }
    } catch (error) {
      console.warn('Failed to load saved feature preferences:', error);
    }
  }

  // Check environment variables (these override localStorage)
  if (process.env.NEXT_PUBLIC_FEATURE_PRICES_ENABLED !== undefined) {
    features.prices.enabled = process.env.NEXT_PUBLIC_FEATURE_PRICES_ENABLED === 'true';
  }

  if (process.env.NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED !== undefined) {
    features.appointment.enabled = process.env.NEXT_PUBLIC_FEATURE_APPOINTMENT_ENABLED === 'true';
  }

  if (process.env.NEXT_PUBLIC_FEATURE_CONTACT_ENABLED !== undefined) {
    features.contact.enabled = process.env.NEXT_PUBLIC_FEATURE_CONTACT_ENABLED === 'true';
  }

  // Override modal messages if provided
  if (process.env.NEXT_PUBLIC_FEATURE_PRICES_MESSAGE) {
    features.prices.modalMessage = process.env.NEXT_PUBLIC_FEATURE_PRICES_MESSAGE;
  }

  if (process.env.NEXT_PUBLIC_FEATURE_APPOINTMENT_MESSAGE) {
    features.appointment.modalMessage = process.env.NEXT_PUBLIC_FEATURE_APPOINTMENT_MESSAGE;
  }

  return features;
}

// Get a specific feature configuration
export function getFeature(featureId: string): FeatureConfig | null {
  const features = loadFeatures();
  return features[featureId] || null;
}

// Check if a feature is enabled
export function isFeatureEnabled(featureId: string): boolean {
  const feature = getFeature(featureId);
  return feature?.enabled || false;
}

// Check if a feature should show a modal
export function shouldShowModal(featureId: string): boolean {
  const feature = getFeature(featureId);
  return feature?.showModal || false;
}

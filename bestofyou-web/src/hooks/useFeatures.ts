import { useMemo } from 'react';
import { loadFeatures, getFeature, isFeatureEnabled, shouldShowModal } from '@/config/features';

export function useFeatures() {
  const features = useMemo(() => loadFeatures(), []);

  return {
    features,
    getFeature: (featureId: string) => getFeature(featureId),
    isEnabled: (featureId: string) => isFeatureEnabled(featureId),
    shouldShowModal: (featureId: string) => shouldShowModal(featureId),
    // Helper for backward compatibility
    showCountdown: !isFeatureEnabled('prices') || !isFeatureEnabled('appointment'),
  };
}

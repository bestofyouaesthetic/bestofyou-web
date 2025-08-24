import React from 'react';
import { DaysCountdown } from '@/components/DaysCountdown';

export default function DaysCountdownStory() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">DaysCountdown</h1>
      <div className="bg-[#c7a97c] p-4 rounded-lg">
        <DaysCountdown />
      </div>
    </div>
  );
}

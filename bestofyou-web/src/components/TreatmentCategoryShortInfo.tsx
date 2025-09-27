'use client';

import React from 'react';

interface TreatmentCategoryShortInfoProps {
  data: {
    betäubung: string;
    kosten: string;
    behandlungsDauer: string;
    ausfallzeit: string;
    nachsorge: string;
    arbeitsfähig: string;
  };
  className?: string;
}

export default function TreatmentCategoryShortInfo({
  data,
  className = '',
}: TreatmentCategoryShortInfoProps) {
  const infoItems = [
    { label: 'Betäubung', value: data.betäubung },
    { label: 'Kosten', value: data.kosten },
    { label: 'Behandlungs-Dauer', value: data.behandlungsDauer },
    { label: 'Ausfallzeit', value: data.ausfallzeit },
    { label: 'Nachsorge', value: data.nachsorge },
    { label: 'Arbeitsfähig', value: data.arbeitsfähig },
  ];

  return (
    <div className={`${className}`}>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Kurzinfo zur Behandlung</h2>

      <div className="overflow-hidden border border-[#c7a97c] rounded-lg">
        <table className="w-full">
          <tbody>
            {infoItems.map((item, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900 border-b border-[#c7a97c]">
                  {item.label}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 border-b border-[#c7a97c]">
                  {item.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

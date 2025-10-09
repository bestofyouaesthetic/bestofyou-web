'use client';

import React from 'react';

interface TreatmentCategoryShortInfoProps {
  data: {
    anwendungsgebiete?: string;
    behandlungsdauer?: string;
    betäubung: string;
    nachsorge: string;
    gesellschaftsfähigkeit?: string;
    wirkung?: string;
    kosten: string;
    // Legacy fields for backward compatibility
    behandlungsDauer?: string;
    ausfallzeit?: string;
    arbeitsfähig?: string;
  };
  className?: string;
}

export default function TreatmentCategoryShortInfo({
  data,
  className = '',
}: TreatmentCategoryShortInfoProps) {
  const infoItems = [
    ...(data.anwendungsgebiete
      ? [{ label: 'Anwendungsgebiete', value: data.anwendungsgebiete }]
      : []),
    {
      label: 'Behandlungsdauer',
      value: data.behandlungsdauer || data.behandlungsDauer || '',
    },
    { label: 'Betäubung', value: data.betäubung },
    { label: 'Nachsorge', value: data.nachsorge },
    {
      label: 'Gesellschaftsfähigkeit',
      value: data.gesellschaftsfähigkeit || data.arbeitsfähig || '',
    },
    ...(data.wirkung ? [{ label: 'Wirkung', value: data.wirkung }] : []),
    { label: 'Kosten', value: data.kosten },
  ];

  return (
    <div className={`${className}`}>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Kurzinfo zur Behandlung</h2>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden border border-[#c7a97c] rounded-lg">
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

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {infoItems.map((item, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border border-[#c7a97c] ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
          >
            <div className="text-sm font-medium text-gray-900 mb-1">{item.label}</div>
            <div className="text-sm text-gray-700">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

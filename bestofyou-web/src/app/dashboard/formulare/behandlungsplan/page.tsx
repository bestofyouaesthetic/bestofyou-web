'use client';

import Link from 'next/link';

export default function BehandlungsplanPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-5 font-sans">
      {/* Action Buttons */}
      <div className="fixed top-5 right-5 flex gap-2 z-[1000] print:hidden">
        <Link
          href="/dashboard"
          className="bg-gray-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors duration-200 text-sm md:text-base"
        >
          ← Zurück zum Dashboard
        </Link>
        <button
          onClick={handlePrint}
          className="bg-[#c7a97c] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors duration-200 text-sm md:text-base"
        >
          🖨️ Drucken
        </button>
      </div>

      {/* PAGE 1 */}
      <div className="w-[210mm] min-h-[297mm] bg-white mx-auto mb-5 p-[20mm] shadow-lg print:shadow-none print:p-[20mm] print:break-after-page">
        {/* Header */}
        <div className="text-center mb-6 border-b-2 border-[#A89B6F] pb-4">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1 tracking-tight">
            Behandlungsplan
          </h1>
          <p className="text-sm text-gray-600 font-light">BestOfYou Aesthetic</p>
        </div>

        {/* Patient Info */}
        <div className="flex gap-8 mb-5 p-3 bg-[#fdfaf5] border-l-4 border-[#A89B6F]">
          <div className="flex gap-2">
            <label className="font-medium text-sm">Patient/in:</label>
            <span
              className="border-b border-gray-300 min-w-[150px] text-sm"
              contentEditable
              suppressContentEditableWarning
            ></span>
          </div>
          <div className="flex gap-2">
            <label className="font-medium text-sm">Geburtsdatum:</label>
            <span
              className="border-b border-gray-300 min-w-[150px] text-sm"
              contentEditable
              suppressContentEditableWarning
            ></span>
          </div>
          <div className="flex gap-2">
            <label className="font-medium text-sm">Datum:</label>
            <span
              className="border-b border-gray-300 min-w-[150px] text-sm"
              contentEditable
              suppressContentEditableWarning
            ></span>
          </div>
        </div>

        {/* Anamnese Section */}
        <div className="mb-5">
          <div className="bg-[#A89B6F] text-white px-3 py-2 font-medium mb-3 text-sm">
            Anamnese & Befund
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Behandlungswunsch / Hauptanliegen
              </label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Was ist das Hauptanliegen des Patienten?"
              ></textarea>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Hauttyp & Hautzustand
              </label>
              <div className="flex gap-5 flex-wrap mt-2">
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="trocken" className="w-4 h-4" />
                  <label htmlFor="trocken" className="text-xs font-medium">
                    Trocken
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="normal" className="w-4 h-4" />
                  <label htmlFor="normal" className="text-xs font-medium">
                    Normal
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="fettig" className="w-4 h-4" />
                  <label htmlFor="fettig" className="text-xs font-medium">
                    Fettig
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="mischhaut" className="w-4 h-4" />
                  <label htmlFor="mischhaut" className="text-xs font-medium">
                    Mischhaut
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="empfindlich" className="w-4 h-4" />
                  <label htmlFor="empfindlich" className="text-xs font-medium">
                    Empfindlich
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Hautprobleme</label>
              <div className="flex gap-5 flex-wrap mt-2">
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="akne" className="w-4 h-4" />
                  <label htmlFor="akne" className="text-xs font-medium">
                    Akne
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="falten" className="w-4 h-4" />
                  <label htmlFor="falten" className="text-xs font-medium">
                    Falten
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="pigment" className="w-4 h-4" />
                  <label htmlFor="pigment" className="text-xs font-medium">
                    Pigmentstörungen
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="narben" className="w-4 h-4" />
                  <label htmlFor="narben" className="text-xs font-medium">
                    Narben
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="rosacea" className="w-4 h-4" />
                  <label htmlFor="rosacea" className="text-xs font-medium">
                    Rosacea
                  </label>
                </div>
                <div className="flex items-center gap-1">
                  <input type="checkbox" id="poren" className="w-4 h-4" />
                  <label htmlFor="poren" className="text-xs font-medium">
                    Große Poren
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Bisherige ästhetische Behandlungen
              </label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Welche Behandlungen wurden bereits durchgeführt?"
              ></textarea>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Kontraindikationen / Besonderheiten
              </label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Gibt es Kontraindikationen oder besondere Hinweise?"
              ></textarea>
            </div>
          </div>
        </div>

        {/* Treatment Goal Section */}
        <div className="mb-5">
          <div className="bg-[#A89B6F] text-white px-3 py-2 font-medium mb-3 text-sm">
            Behandlungsziel
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Definiertes Behandlungsziel
              </label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Was soll durch die Behandlung erreicht werden?"
              ></textarea>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Erwartete Behandlungsdauer
              </label>
              <input
                type="text"
                className="border-b border-gray-300 px-0.5 py-1 text-base focus:outline-none focus:border-[#A89B6F]"
                placeholder="z.B. 3-6 Monate"
              />
            </div>
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Anzahl geplanter Sitzungen
              </label>
              <input
                type="number"
                className="border-b border-gray-300 px-0.5 py-1 text-base focus:outline-none focus:border-[#A89B6F]"
                placeholder="z.B. 6"
              />
            </div>
          </div>
        </div>

        <div className="text-center mt-5 text-xs text-gray-600 font-light">Seite 1 von 2</div>
      </div>

      {/* PAGE 2 */}
      <div className="w-[210mm] min-h-[297mm] bg-white mx-auto p-[20mm] shadow-lg print:shadow-none print:p-[20mm]">
        {/* Header */}
        <div className="text-center mb-6 border-b-2 border-[#A89B6F] pb-4">
          <h1 className="text-2xl font-semibold text-gray-800 mb-1 tracking-tight">
            Behandlungsplan
          </h1>
          <p className="text-sm text-gray-600 font-light">BestOfYou Aesthetic (Fortsetzung)</p>
        </div>

        {/* Patient Info */}
        <div className="flex gap-8 mb-5 p-3 bg-[#fdfaf5] border-l-4 border-[#A89B6F]">
          <div className="flex gap-2">
            <label className="font-medium text-sm">Patient/in:</label>
            <span
              className="border-b border-gray-300 min-w-[150px] text-sm"
              contentEditable
              suppressContentEditableWarning
            ></span>
          </div>
          <div className="flex gap-2">
            <label className="font-medium text-sm">Datum:</label>
            <span
              className="border-b border-gray-300 min-w-[150px] text-sm"
              contentEditable
              suppressContentEditableWarning
            ></span>
          </div>
        </div>

        {/* Planned Treatments Section */}
        <div className="mb-5">
          <div className="bg-[#A89B6F] text-white px-3 py-2 font-medium mb-3 text-sm">
            Geplante Behandlungen
          </div>

          <table className="w-full border-collapse mt-2">
            <thead>
              <tr>
                <th
                  className="border border-gray-300 p-2 text-left text-[10pt] bg-[#f0f0f0] font-semibold"
                  style={{ width: '15%' }}
                >
                  Datum
                </th>
                <th
                  className="border border-gray-300 p-2 text-left text-[10pt] bg-[#f0f0f0] font-semibold"
                  style={{ width: '30%' }}
                >
                  Behandlung
                </th>
                <th
                  className="border border-gray-300 p-2 text-left text-[10pt] bg-[#f0f0f0] font-semibold"
                  style={{ width: '30%' }}
                >
                  Details / Parameter
                </th>
                <th
                  className="border border-gray-300 p-2 text-left text-[10pt] bg-[#f0f0f0] font-semibold"
                  style={{ width: '15%' }}
                >
                  Kosten (€)
                </th>
                <th
                  className="border border-gray-300 p-2 text-left text-[10pt] bg-[#f0f0f0] font-semibold"
                  style={{ width: '10%' }}
                >
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {[...Array(6)].map((_, i) => (
                <tr key={i}>
                  <td className="border border-gray-300 p-2">
                    <input type="date" className="w-full border-none p-1 text-[10pt]" />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input type="text" className="w-full border-none p-1 text-[10pt]" />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input type="text" className="w-full border-none p-1 text-[10pt]" />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input type="number" className="w-full border-none p-1 text-[10pt]" />
                  </td>
                  <td className="border border-gray-300 p-2">
                    <input
                      type="text"
                      className="w-full border-none p-1 text-[10pt]"
                      placeholder="Geplant"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td
                  colSpan={3}
                  className="border border-gray-300 p-2 text-right font-semibold text-[10pt]"
                >
                  Gesamtkosten:
                </td>
                <td className="border border-gray-300 p-2">
                  <input
                    type="number"
                    className="w-full border-none p-1 text-[10pt] font-semibold"
                  />
                </td>
                <td className="border border-gray-300 p-2"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Care Recommendations Section */}
        <div className="mb-5">
          <div className="bg-[#A89B6F] text-white px-3 py-2 font-medium mb-3 text-sm">
            Pflegeempfehlungen
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">
                Heimische Pflegeroutine
              </label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Empfohlene Produkte und Pflegeroutine für zu Hause..."
              ></textarea>
            </div>
          </div>

          <div className="flex gap-4 mb-3">
            <div className="flex-1 flex flex-col">
              <label className="font-medium text-xs text-gray-800 mb-1">Verhaltenshinweise</label>
              <textarea
                className="min-h-[60px] border border-gray-300 p-2 text-base resize-vertical focus:outline-none focus:border-[#A89B6F]"
                placeholder="Wichtige Hinweise (z.B. Sonnenschutz, Vermeidung bestimmter Aktivitäten)..."
              ></textarea>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-[#fffbf0] border border-[#A89B6F] p-3 my-2 text-xs text-gray-600 font-light">
          <strong>Wichtige Hinweise:</strong>
          <br />
          • Die Behandlung kann jederzeit angepasst oder abgebrochen werden
          <br />
          • Kosten können je nach individuellem Verlauf variieren
          <br />
          • Nebenwirkungen und Risiken wurden im Aufklärungsgespräch besprochen
          <br />• Kontrolltermine sind wichtig für den Behandlungserfolg
        </div>

        {/* Consent Section */}
        <div className="mb-5">
          <div className="bg-[#A89B6F] text-white px-3 py-2 font-medium mb-3 text-sm">
            Einverständniserklärung
          </div>

          <div className="flex gap-5 flex-wrap mb-2">
            <div className="flex items-center gap-1">
              <input type="checkbox" id="aufklaerung" className="w-4 h-4" />
              <label htmlFor="aufklaerung" className="text-xs font-medium">
                Ich wurde ausführlich über die geplanten Behandlungen aufgeklärt
              </label>
            </div>
          </div>

          <div className="flex gap-5 flex-wrap mb-2">
            <div className="flex items-center gap-1">
              <input type="checkbox" id="kosten" className="w-4 h-4" />
              <label htmlFor="kosten" className="text-xs font-medium">
                Ich wurde über die Kosten informiert und stimme diesen zu
              </label>
            </div>
          </div>

          <div className="flex gap-5 flex-wrap">
            <div className="flex items-center gap-1">
              <input type="checkbox" id="plan" className="w-4 h-4" />
              <label htmlFor="plan" className="text-xs font-medium">
                Ich stimme dem Behandlungsplan zu
              </label>
            </div>
          </div>
        </div>

        {/* Signature Area */}
        <div className="flex gap-8 mt-10">
          <div className="flex-1 border-t border-[#333333] pt-1">
            <p className="text-xs text-gray-600 font-light">Datum</p>
          </div>
          <div className="flex-1 border-t border-[#333333] pt-1">
            <p className="text-xs text-gray-600 font-light">Unterschrift Patient/in</p>
          </div>
          <div className="flex-1 border-t border-[#333333] pt-1">
            <p className="text-xs text-gray-600 font-light">Unterschrift Behandler/in</p>
          </div>
        </div>

        <div className="text-center mt-5 text-xs text-gray-600 font-light">Seite 2 von 2</div>
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}

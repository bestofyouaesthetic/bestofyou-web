'use client';

import React from 'react';
import { menuConfig, menuLabels, type MenuKey } from '@/config/menu';

// Get all Level 3 treatments from menu config
function getAllLevel3Treatments(): Array<{
  key: MenuKey;
  name: string;
  category: string;
  categoryKey: MenuKey;
}> {
  const treatments: Array<{
    key: MenuKey;
    name: string;
    category: string;
    categoryKey: MenuKey;
  }> = [];

  menuConfig.forEach(category => {
    category.itemKeys.forEach(treatmentKey => {
      treatments.push({
        key: treatmentKey,
        name: menuLabels[treatmentKey],
        category: menuLabels[category.titleKey],
        categoryKey: category.titleKey,
      });
    });
  });

  return treatments;
}

export default function ImageManagementPage() {
  const treatments = getAllLevel3Treatments();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-content">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif text-gray-800 mb-4">
              Bildverwaltung für Level 3 Landing Pages
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Verwalten Sie Hero-Bilder für alle Level 3 Behandlungen. Laden Sie Originalbilder
              hoch, verarbeiten Sie sie nach den Anforderungen und laden Sie das finale Ergebnis
              hoch. Verarbeitete Bilder werden automatisch in den entsprechenden Ordnerpfaden unter
              <code className="bg-gray-200 px-2 py-1 rounded text-sm">
                public/behandlungen/
              </code>{' '}
              gespeichert.
            </p>
          </div>

          {/* Predefined Paths */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-green-900 mb-3">
              📁 Vordefinierte Ordnerstruktur
            </h2>
            <div className="text-sm text-green-800 space-y-2">
              <p>
                Alle verarbeiteten Bilder werden automatisch in den entsprechenden Ordnern unter{' '}
                <code className="bg-green-200 px-2 py-1 rounded">public/behandlungen/</code>{' '}
                gespeichert:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                <div>
                  <div className="font-medium text-green-900 mb-2">Anti-Aging</div>
                  <div className="text-xs space-y-1">
                    <div>• dekolleteverjuengung/</div>
                    <div>• fadenlifting/</div>
                    <div>• halsstraffung/</div>
                    <div>• handverjuengung/</div>
                    <div>• mesotherapie/</div>
                    <div>• prpbehandlungantiaging/</div>
                    <div>• sonnengeschaedigtehaut/</div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-green-900 mb-2">Biostimulatoren</div>
                  <div className="text-xs space-y-1">
                    <div>• polynukleotide/</div>
                    <div>• profhilo/</div>
                    <div>• prpbehandlung/</div>
                    <div>• radiesse/</div>
                    <div>• sculptra/</div>
                    <div>• skinbooster/</div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-green-900 mb-2">Body Shaping</div>
                  <div className="text-xs space-y-1">
                    <div>• abnehmespritze/</div>
                    <div>• lipolyse/</div>
                    <div>• sculptrabody/</div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-green-900 mb-2">Botox®</div>
                  <div className="text-xs space-y-1">
                    <div>• augenbrauenlifting/</div>
                    <div>• bunnylines/</div>
                    <div>• gesichtsverschmaelerung/</div>
                    <div>• gummysmile/</div>
                    <div>• halsfalten/</div>
                    <div>• hyperhidrose/</div>
                    <div>• kraehenfuesse/</div>
                    <div>• lipflip/</div>
                    <div>• masseter/</div>
                    <div>• microbotox/</div>
                    <div>• migraene/</div>
                    <div>• migraenebehandlung/</div>
                    <div>• mundwinkelanheben/</div>
                    <div>• nasenspitzeanheben/</div>
                    <div>• schwitzenbehandlung/</div>
                    <div>• stirnfalten/</div>
                    <div>• zaehneknirschenbehandlung/</div>
                    <div>• zornesfalte/</div>
                  </div>
                </div>
                <div>
                  <div className="font-medium text-green-900 mb-2">Hyaluron</div>
                  <div className="text-xs space-y-1">
                    <div>• hyaluronidase/</div>
                    <div>• jawlinecontouring/</div>
                    <div>• kinnaufbau/</div>
                    <div>• lippenaufspritzen/</div>
                    <div>• marionettenfalten/</div>
                    <div>• mundfalten/</div>
                    <div>• nasenkorrektur/</div>
                    <div>• nasolabialfalte/</div>
                    <div>• russianlipps/</div>
                    <div>• traenenrinne/</div>
                    <div>• vlift/</div>
                    <div>• wangenaufbau/</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-100 rounded border border-green-300">
                <div className="font-medium text-green-900 mb-1">💡 Automatische Integration</div>
                <div className="text-xs text-green-800">
                  Bilder in diesen Ordnern können direkt in den img-Tags referenziert werden:
                  <div className="mt-2 space-y-1">
                    <code className="block bg-green-200 px-2 py-1 rounded">
                      &lt;img src=&quot;/behandlungen/botox/stirnfalten/stirnfalten_1.webp&quot;
                      /&gt;
                    </code>
                    <code className="block bg-green-200 px-2 py-1 rounded">
                      &lt;img src=&quot;/behandlungen/botox/stirnfalten/stirnfalten_2.webp&quot;
                      /&gt;
                    </code>
                  </div>
                  <div className="mt-2 text-xs text-green-700">
                    <strong>Benennungskonvention:</strong> [behandlung]_[nummer].webp
                  </div>
                </div>
              </div>

              {/* Visual Preview Example */}
              <div className="mt-4 p-3 bg-purple-100 rounded border border-purple-300">
                <div className="font-medium text-purple-900 mb-2">
                  👁️ Visuelle Vorschau (150x150)
                </div>
                <div className="text-xs text-purple-800 mb-3">
                  Bilder werden in der Tabelle als 150x150 Pixel Vorschau angezeigt:
                </div>
                <div className="flex space-x-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-200 rounded border-2 border-dashed border-gray-400 flex items-center justify-center mb-1">
                      <span className="text-xs text-gray-500">📷</span>
                    </div>
                    <div className="text-xs text-purple-700">Eingabebild</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-200 rounded border-2 border-dashed border-gray-400 flex items-center justify-center mb-1">
                      <span className="text-xs text-gray-500">✨</span>
                    </div>
                    <div className="text-xs text-purple-700">Ergebnisbild</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">📋 Workflow</h2>
            <div className="space-y-2 text-blue-800">
              <p>
                <strong>Bildverarbeitungs-Pipeline:</strong>
              </p>
              <ol className="list-decimal list-inside ml-4 space-y-1">
                <li>
                  <strong>Eingabebild:</strong> Originalbild hochladen (600x600 PNG/JPG aus
                  Midjourney)
                </li>
                <li>
                  <strong>Verarbeitung:</strong> Bild nach Anforderungen bearbeiten (transparenter
                  Hintergrund, Markierungen, etc.)
                </li>
                <li>
                  <strong>Ergebnisbild:</strong> Finales verarbeitetes Bild hochladen (PNG/JPG)
                </li>
                <li>
                  <strong>Automatische Speicherung:</strong> Das Bild wird automatisch im
                  entsprechenden Ordner unter{' '}
                  <code className="bg-blue-200 px-1 rounded text-xs">public/behandlungen/</code>{' '}
                  gespeichert
                </li>
              </ol>
              <p className="mt-3">
                <strong>Vorschau:</strong> Bilder werden in 150x150 Pixel Vorschau angezeigt, damit
                Sie Ihre Arbeit visuell überprüfen können
              </p>
            </div>
          </div>

          {/* Image Requirements */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">📋 Bildanforderungen</h2>
            <div className="text-blue-800 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="font-medium mb-2">Eingabebild:</div>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• 600x600 Pixel (PNG/JPG)</li>
                    <li>• Aus Midjourney generiert</li>
                    <li>• Gesicht und Oberkörper sichtbar</li>
                    <li>• Professionelle Qualität</li>
                  </ul>
                </div>
                <div>
                  <div className="font-medium mb-2">Ergebnisbild:</div>
                  <ul className="text-sm space-y-1 ml-4">
                    <li>• 600x600 Pixel (PNG/JPG)</li>
                    <li>• Transparenter Hintergrund</li>
                    <li>• Markierungen im Gesicht für Behandlungsbereich (falls nötig)</li>
                    <li>• Professionelle Qualität</li>
                    <li>• Gesicht und Oberkörper sichtbar</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Treatments Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/3">
                      Eingabebild (150x150)
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/3">
                      Behandlungsname
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase tracking-wider w-1/3">
                      Ergebnisbild (150x150)
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {treatments.map(treatment => (
                    <tr key={treatment.key} className="hover:bg-gray-50">
                      {/* Input Image */}
                      <td className="px-4 py-4">
                        <div className="space-y-3">
                          {/* Image Preview Area */}
                          <div className="w-full h-32 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                            <div className="text-center text-gray-500">
                              <div className="text-2xl mb-2">📷</div>
                              <div className="text-xs">Eingabebild</div>
                            </div>
                          </div>

                          {/* Upload Button */}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            multiple
                            className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-gray-50 file:text-gray-700 hover:file:bg-gray-100"
                            onChange={e => {
                              const files = Array.from(e.target.files || []);
                              if (files.length > 0) {
                                console.log(
                                  `Input images for ${treatment.name}:`,
                                  files.map(f => f.name)
                                );
                                // TODO: Handle multiple input image uploads and show previews
                              }
                            }}
                          />
                          <div className="text-xs text-gray-400">
                            Originalbilder (PNG/JPG) - Mehrere Dateien möglich
                          </div>
                        </div>
                      </td>

                      {/* Treatment Name */}
                      <td className="px-4 py-4">
                        <div className="text-sm font-medium text-gray-900">{treatment.name}</div>
                        <div className="text-xs text-gray-500 mt-1">{treatment.category}</div>
                        <div className="text-xs text-gray-400 font-mono mt-1">{treatment.key}</div>
                      </td>

                      {/* Result Image */}
                      <td className="px-4 py-4">
                        <div className="space-y-3">
                          {/* Image Preview Area */}
                          <div className="w-full h-32 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                            <div className="text-center text-gray-500">
                              <div className="text-2xl mb-2">✨</div>
                              <div className="text-xs">Ergebnisbild</div>
                            </div>
                          </div>

                          {/* Upload Button */}
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            multiple
                            className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                            onChange={e => {
                              const files = Array.from(e.target.files || []);
                              if (files.length > 0) {
                                console.log(
                                  `Result images for ${treatment.name}:`,
                                  files.map(f => f.name)
                                );
                                // TODO: Handle multiple result image uploads
                              }
                            }}
                          />

                          {/* Expected Filename */}
                          <div className="bg-green-50 border border-green-200 rounded p-2">
                            <div className="text-xs text-green-800">
                              <div className="font-medium mb-1">📁 Erwarteter Dateiname:</div>
                              <code className="text-green-700 font-mono">
                                {treatment.key}_1.webp, {treatment.key}_2.webp
                              </code>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-2">📊 Zusammenfassung</h3>
            <p className="text-green-800">
              Gesamtbehandlungen: <strong>{treatments.length}</strong> | Benötigte Bilder:{' '}
              <strong>{treatments.length}</strong> | Status:{' '}
              <span className="text-red-600 font-semibold">Alle ausstehend</span>
            </p>
          </div>

          {/* Commands Reference */}
          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">🛠️ Befehlsreferenz</h3>

            {/* WebP Conversion Commands */}
            <div className="mb-6">
              <h4 className="text-md font-medium text-gray-800 mb-3">WebP-Konvertierungsbefehle</h4>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="mb-2">
                  <span className="text-gray-400">
                    # Convert all images in webp-gen folder to WebP
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-yellow-400">yarn convert-images</span>
                </div>
                <div className="mb-2">
                  <span className="text-gray-400"># Convert with custom quality</span>
                </div>
                <div className="mb-2">
                  <span className="text-yellow-400">yarn convert-images --quality 90</span>
                </div>
                <div className="mb-2">
                  <span className="text-gray-400"># Convert single image</span>
                </div>
                <div className="mb-2">
                  <span className="text-yellow-400">yarn convert-image input.png output.webp</span>
                </div>
                <div className="mb-2">
                  <span className="text-gray-400"># Convert single image with custom quality</span>
                </div>
                <div>
                  <span className="text-yellow-400">
                    yarn convert-image input.png --quality 95 --format webp
                  </span>
                </div>
              </div>
            </div>

            {/* Path Assignment */}
            <div className="mb-6">
              <h4 className="text-md font-medium text-gray-800 mb-3">Automatische Pfadzuweisung</h4>
              <div className="bg-gray-900 text-purple-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="mb-2">
                  <span className="text-gray-400">
                    # Bilder werden automatisch in den entsprechenden Ordnern gespeichert:
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-yellow-400">
                    public/behandlungen/[kategorie]/[behandlung]/
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-gray-400"># Beispiel mit Benennungskonvention:</span>
                </div>
                <div className="mb-2">
                  <span className="text-green-400">
                    public/behandlungen/botox/stirnfalten/stirnfalten_1.webp
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-green-400">
                    public/behandlungen/botox/stirnfalten/stirnfalten_2.webp
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-green-400">
                    public/behandlungen/hyaluron/lippenaufspritzen/lippenaufspritzen_1.webp
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-gray-400"># Direkte Verwendung in img-Tags:</span>
                </div>
                <div className="mb-2">
                  <span className="text-blue-400">
                    &lt;img src=&quot;/behandlungen/botox/stirnfalten/stirnfalten_1.webp&quot; /&gt;
                  </span>
                </div>
                <div>
                  <span className="text-blue-400">
                    &lt;img
                    src=&quot;/behandlungen/hyaluron/lippenaufspritzen/lippenaufspritzen_1.webp&quot;
                    /&gt;
                  </span>
                </div>
              </div>
            </div>

            {/* Midjourney Command Template */}
            <div>
              <h4 className="text-md font-medium text-gray-800 mb-3">Midjourney-Befehlsvorlage</h4>
              <div className="bg-gray-900 text-blue-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="mb-2">
                  <span className="text-gray-400"># Template for generating treatment images</span>
                </div>
                <div className="mb-2">
                  <span className="text-yellow-400">/imagine prompt:</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">
                    professional medical aesthetic treatment illustration,
                  </span>
                </div>
                <div className="mb-2">
                  <span className="text-white">[TREATMENT_NAME] procedure,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">beautiful woman, 25-35 years old,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">clean medical environment,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">soft professional lighting,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">minimalist composition,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">600x600 pixels,</span>
                </div>
                <div className="mb-2">
                  <span className="text-white">--ar 1:1 --style raw --v 6</span>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="text-gray-400 text-xs">
                    <div>
                      Replace [TREATMENT_NAME] with specific treatment (e.g., &quot;Botox&quot;,
                      &quot;Hyaluron&quot;, &quot;Anti-aging&quot;)
                    </div>
                    <div>Use --ar 1:1 for square format, --style raw for realistic results</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';

interface VersionInfo {
  nummer: string;
  datum: string;
  aenderungsprotokoll: string[];
}

interface Dokument {
  id: string;
  titel: string;
  untertitel: string;
  status: string;
  sprache: string;
  wasserzeichen: string;
  version: VersionInfo;
}

interface Kontakt {
  name?: string;
  email: string;
  telefon: string;
}

interface Anbieter {
  rechtsname: string;
  adresse: string;
  marke: string;
  kontakt: Kontakt;
}

interface Belegarzt {
  titel: string;
  vollerName: string;
  geburtsdatum: string;
  adresse: string;
  kontakt: Kontakt;
}

interface Parteien {
  anbieter: Anbieter;
  belegarzt: Belegarzt;
}

interface Metadaten {
  unterzeichnungsort: string;
  unterzeichnungsdatum: string;
  anwendbaresRecht: string;
  gerichtsstand: string;
}

interface Variablen {
  standort: string;
  vertragsbeginn: string;
  laufzeitMonate: number | null;
  kuendigungsfristMonate: number | null;
  seitenkopfLinks: string;
  seitenkopfRechts: string;
  seitenfussLinks: string;
  seitenfussRechts: string;
  waehrung: string;
}

interface Definition {
  id: string;
  begriff: string;
  text: string;
}

interface Klausel {
  id: string;
  absatz?: string;
  text: string;
  unterpunkte?: { id: string; text: string }[];
}

interface Abschnitt {
  id: string;
  zeichen: string;
  titel: string;
  klauseln: Klausel[];
}

interface Unterschrift {
  rolle: string;
  bezeichnung: string;
  ort: string;
  datum: string;
  name: string;
  signaturBild: string;
}

interface Vertrag {
  praeambel: string;
  definitionen: Definition[];
  abschnitte: Abschnitt[];
  unterschriften: Unterschrift[];
}

interface Raum {
  raum: string;
  nutzung: string;
}

interface Anlage {
  id: string;
  titel: string;
  typ: string;
  referenzDatei: string;
  raeume?: Raum[];
}

interface Anhang {
  id: string;
  label: string;
  pfad: string;
}

interface Document {
  schemaVersion: string;
  dokument: Dokument;
  parteien: Parteien;
  metadaten: Metadaten;
  variablen: Variablen;
  vertrag: Vertrag;
  anlagen: Anlage[];
  anhaenge: Anhang[];
}

interface ContractSchema {
  documents: Document[];
}

const ContractBuilderPage = () => {
  const [contractData, setContractData] = useState<ContractSchema | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState('');

  const handleLoadContract = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setContractData(parsed);
      setError('');
    } catch {
      setError('Invalid JSON format. Please check your input.');
      setContractData(null);
    }
  };

  const handleLoadExample = () => {
    const exampleContract: ContractSchema = {
      documents: [
        {
          schemaVersion: '1.0.0',
          dokument: {
            id: 'BV-2025-001',
            titel: 'Belegarztvertrag',
            untertitel: '',
            status: 'Entwurf',
            sprache: 'de-DE',
            wasserzeichen: '',
            version: {
              nummer: '1.0',
              datum: '06. Oktober 2025',
              aenderungsprotokoll: [],
            },
          },
          parteien: {
            anbieter: {
              rechtsname: 'Best of You GmbH',
              adresse: 'Musterstraße 123, 80331 München',
              marke: '',
              kontakt: {
                name: 'Geschäftsführung',
                email: 'info@bestofyou.de',
                telefon: '+49 (0) 89 123456-0',
              },
            },
            belegarzt: {
              titel: 'Dr. med.',
              vollerName: 'Dr. med. Maria Müller',
              geburtsdatum: '15. März 1980',
              adresse: 'Beispielweg 45, 80333 München',
              kontakt: {
                email: 'dr.mueller@praxis-beispiel.de',
                telefon: '+49 (0) 89 987654-0',
              },
            },
          },
          metadaten: {
            unterzeichnungsort: 'München',
            unterzeichnungsdatum: '06. Oktober 2025',
            anwendbaresRecht: 'Bundesrepublik Deutschland',
            gerichtsstand: 'Amtsgericht München',
          },
          variablen: {
            standort: 'München, Musterstraße 123',
            vertragsbeginn: '01. November 2025',
            laufzeitMonate: 24,
            kuendigungsfristMonate: 3,
            seitenkopfLinks: 'Best of You GmbH',
            seitenkopfRechts: 'Belegarztvertrag',
            seitenfussLinks: '',
            seitenfussRechts: '',
            waehrung: 'EUR',
          },
          vertrag: {
            praeambel:
              'zwischen der Best of You GmbH, vertreten durch die Geschäftsführung, Musterstraße 123, 80331 München – nachfolgend „Betreiber" genannt – und Dr. med. Maria Müller, Beispielweg 45, 80333 München – nachfolgend „Belegarzt" genannt – wird folgender Vertrag geschlossen:',
            definitionen: [],
            abschnitte: [
              {
                id: 's1',
                zeichen: '§ 1',
                titel: 'Vertragsgegenstand',
                klauseln: [
                  {
                    id: 'k1_1',
                    absatz: '(1)',
                    text: 'Der Betreiber überlässt dem Belegarzt die in Anlage 1 näher bezeichneten Praxisräumlichkeiten zur Durchführung medizinisch-ästhetischer Behandlungen im Rahmen seiner ärztlichen Tätigkeit.',
                  },
                  {
                    id: 'k1_2',
                    absatz: '(2)',
                    text: 'Der Belegarzt verpflichtet sich, die überlassenen Räumlichkeiten ausschließlich für die vereinbarten medizinischen Zwecke zu nutzen und die gesetzlichen sowie berufsrechtlichen Bestimmungen einzuhalten.',
                  },
                ],
              },
              {
                id: 's2',
                zeichen: '§ 2',
                titel: 'Vertragslaufzeit',
                klauseln: [
                  {
                    id: 'k2_1',
                    absatz: '(1)',
                    text: 'Dieser Vertrag beginnt am 01. November 2025 und wird für die Dauer von 24 Monaten geschlossen.',
                  },
                  {
                    id: 'k2_2',
                    absatz: '(2)',
                    text: 'Der Vertrag verlängert sich nach Ablauf der Erstlaufzeit automatisch um jeweils weitere 12 Monate, sofern er nicht von einer Vertragspartei mit einer Frist von 3 Monaten zum Monatsende schriftlich gekündigt wird.',
                  },
                ],
              },
              {
                id: 's3',
                zeichen: '§ 3',
                titel: 'Vergütung',
                klauseln: [
                  {
                    id: 'k3_1',
                    absatz: '(1)',
                    text: 'Die Vergütungsregelungen sind in Anlage 2 zum Vertrag festgelegt.',
                  },
                  {
                    id: 'k3_2',
                    absatz: '(2)',
                    text: 'Alle Beträge verstehen sich zuzüglich der jeweils geltenden gesetzlichen Umsatzsteuer.',
                  },
                ],
              },
              {
                id: 's4',
                zeichen: '§ 4',
                titel: 'Salvatorische Klausel',
                klauseln: [
                  {
                    id: 'k4_1',
                    absatz: '(1)',
                    text: 'Sollten einzelne Bestimmungen dieses Vertrages unwirksam oder undurchführbar sein oder werden, so wird hierdurch die Wirksamkeit der übrigen Bestimmungen nicht berührt.',
                  },
                  {
                    id: 'k4_2',
                    absatz: '(2)',
                    text: 'Die Vertragsparteien verpflichten sich, anstelle der unwirksamen oder undurchführbaren Bestimmung eine wirksame Regelung zu treffen, die dem wirtschaftlichen Zweck der unwirksamen Bestimmung am nächsten kommt.',
                  },
                ],
              },
            ],
            unterschriften: [
              {
                rolle: 'betreiber',
                bezeichnung: 'Best of You GmbH',
                ort: 'München',
                datum: '06. Oktober 2025',
                name: 'Die Geschäftsführung',
                signaturBild: '',
              },
              {
                rolle: 'belegarzt',
                bezeichnung: 'Belegarzt',
                ort: 'München',
                datum: '06. Oktober 2025',
                name: 'Dr. med. Maria Müller',
                signaturBild: '',
              },
            ],
          },
          anlagen: [],
          anhaenge: [],
        },
        {
          schemaVersion: '1.0.0',
          dokument: {
            id: 'BV-2025-001-A1',
            titel: 'Anlage 1 zum Belegarztvertrag',
            untertitel: 'Beschreibung der Praxisräumlichkeiten',
            status: 'Entwurf',
            sprache: 'de-DE',
            wasserzeichen: '',
            version: {
              nummer: '1.0',
              datum: '06. Oktober 2025',
              aenderungsprotokoll: [],
            },
          },
          parteien: {
            anbieter: {
              rechtsname: 'Best of You GmbH',
              adresse: 'Musterstraße 123, 80331 München',
              marke: '',
              kontakt: {
                name: 'Geschäftsführung',
                email: 'info@bestofyou.de',
                telefon: '+49 (0) 89 123456-0',
              },
            },
            belegarzt: {
              titel: 'Dr. med.',
              vollerName: 'Dr. med. Maria Müller',
              geburtsdatum: '15. März 1980',
              adresse: 'Beispielweg 45, 80333 München',
              kontakt: {
                email: 'dr.mueller@praxis-beispiel.de',
                telefon: '+49 (0) 89 987654-0',
              },
            },
          },
          metadaten: {
            unterzeichnungsort: 'München',
            unterzeichnungsdatum: '06. Oktober 2025',
            anwendbaresRecht: 'Bundesrepublik Deutschland',
            gerichtsstand: 'Amtsgericht München',
          },
          variablen: {
            standort: 'München, Musterstraße 123',
            vertragsbeginn: '01. November 2025',
            laufzeitMonate: null,
            kuendigungsfristMonate: null,
            seitenkopfLinks: 'Best of You GmbH',
            seitenkopfRechts: 'Anlage 1',
            seitenfussLinks: '',
            seitenfussRechts: '',
            waehrung: 'EUR',
          },
          vertrag: {
            praeambel: '',
            definitionen: [],
            abschnitte: [
              {
                id: 's1',
                zeichen: '1.',
                titel: 'Praxisräumlichkeiten',
                klauseln: [
                  {
                    id: 'k1_1',
                    text: 'Dem Belegarzt werden folgende Räumlichkeiten in der Best of You GmbH, Musterstraße 123, 80331 München zur Nutzung überlassen:',
                    unterpunkte: [
                      {
                        id: 'k1_1_a',
                        text: 'Behandlungsraum Nr. 1 (ca. 25 qm)',
                      },
                      {
                        id: 'k1_1_b',
                        text: 'Behandlungsraum Nr. 2 (ca. 20 qm)',
                      },
                      {
                        id: 'k1_1_c',
                        text: 'Mitnutzung des Empfangsbereichs',
                      },
                      {
                        id: 'k1_1_d',
                        text: 'Mitnutzung des Wartebereichs',
                      },
                    ],
                  },
                ],
              },
              {
                id: 's2',
                zeichen: '2.',
                titel: 'Ausstattung',
                klauseln: [
                  {
                    id: 'k2_1',
                    text: 'Die Räumlichkeiten sind mit folgender medizinischer Grundausstattung versehen:',
                    unterpunkte: [
                      {
                        id: 'k2_1_a',
                        text: 'Behandlungsliegen',
                      },
                      {
                        id: 'k2_1_b',
                        text: 'Medizinische Beleuchtung',
                      },
                      {
                        id: 'k2_1_c',
                        text: 'Hygienische Waschgelegenheiten',
                      },
                    ],
                  },
                ],
              },
            ],
            unterschriften: [],
          },
          anlagen: [],
          anhaenge: [],
        },
      ],
    };

    setJsonInput(JSON.stringify(exampleContract, null, 2));
    setContractData(exampleContract);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Contract Builder</h1>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Load Contract Data</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Paste JSON Contract Schema
              </label>
              <textarea
                value={jsonInput}
                onChange={e => setJsonInput(e.target.value)}
                className="w-full h-48 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Paste your contract JSON here..."
              />
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <div className="flex gap-4">
              <button
                onClick={handleLoadContract}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
              >
                Load Contract
              </button>
              <button
                onClick={handleLoadExample}
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
              >
                Load Example
              </button>
              <button
                onClick={() => {
                  setJsonInput('');
                  setContractData(null);
                  setError('');
                }}
                className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Contract Preview Section */}
        {contractData && (
          <div className="space-y-12">
            {contractData.documents.map((doc, docIndex) => (
              <div key={doc.dokument.id} className="bg-white rounded-lg shadow-md p-8">
                <div className="max-w-4xl mx-auto">
                  {/* Document Number Badge */}
                  <div className="mb-4">
                    <span className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Dokument {docIndex + 1} von {contractData.documents.length}
                    </span>
                  </div>

                  {/* Document Header */}
                  <div className="text-center mb-8 border-b-2 border-gray-200 pb-6">
                    <h1 className="text-3xl font-bold mb-2">{doc.dokument.titel}</h1>
                    {doc.dokument.untertitel && (
                      <p className="text-xl text-gray-600 mb-4">{doc.dokument.untertitel}</p>
                    )}
                    <div className="flex justify-between text-sm text-gray-500">
                      <span>Version: {doc.dokument.version.nummer}</span>
                      <span>Status: {doc.dokument.status}</span>
                      <span>Datum: {doc.dokument.version.datum}</span>
                    </div>
                    {doc.dokument.wasserzeichen && (
                      <div className="mt-4 text-red-500 font-bold text-2xl opacity-30">
                        {doc.dokument.wasserzeichen}
                      </div>
                    )}
                  </div>

                  {/* Parties Section */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Vertragsparteien</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Anbieter */}
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-2 text-gray-700">Betreiber</h3>
                        <p className="font-medium">{doc.parteien.anbieter.rechtsname}</p>
                        {doc.parteien.anbieter.marke && (
                          <p className="text-sm text-gray-600">{doc.parteien.anbieter.marke}</p>
                        )}
                        <p className="text-sm text-gray-600 mt-2">
                          {doc.parteien.anbieter.adresse}
                        </p>
                        <div className="mt-3 text-sm">
                          {doc.parteien.anbieter.kontakt.name && (
                            <p>
                              <span className="font-medium">Kontakt:</span>{' '}
                              {doc.parteien.anbieter.kontakt.name}
                            </p>
                          )}
                          <p>
                            <span className="font-medium">E-Mail:</span>{' '}
                            {doc.parteien.anbieter.kontakt.email}
                          </p>
                          <p>
                            <span className="font-medium">Telefon:</span>{' '}
                            {doc.parteien.anbieter.kontakt.telefon}
                          </p>
                        </div>
                      </div>

                      {/* Belegarzt */}
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-lg mb-2 text-gray-700">Belegarzt</h3>
                        <p className="font-medium">{doc.parteien.belegarzt.vollerName}</p>
                        <p className="text-sm text-gray-600">
                          Geburtsdatum: {doc.parteien.belegarzt.geburtsdatum}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          {doc.parteien.belegarzt.adresse}
                        </p>
                        <div className="mt-3 text-sm">
                          <p>
                            <span className="font-medium">E-Mail:</span>{' '}
                            {doc.parteien.belegarzt.kontakt.email}
                          </p>
                          <p>
                            <span className="font-medium">Telefon:</span>{' '}
                            {doc.parteien.belegarzt.kontakt.telefon}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Variables Section */}
                  <div className="mb-8 bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 text-gray-700">Vertragsdaten</h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="font-medium">Standort:</span> {doc.variablen.standort}
                      </div>
                      <div>
                        <span className="font-medium">Vertragsbeginn:</span>{' '}
                        {doc.variablen.vertragsbeginn}
                      </div>
                      {doc.variablen.laufzeitMonate && (
                        <div>
                          <span className="font-medium">Laufzeit:</span>{' '}
                          {doc.variablen.laufzeitMonate} Monate
                        </div>
                      )}
                      {doc.variablen.kuendigungsfristMonate && (
                        <div>
                          <span className="font-medium">Kündigungsfrist:</span>{' '}
                          {doc.variablen.kuendigungsfristMonate} Monate
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Währung:</span> {doc.variablen.waehrung}
                      </div>
                    </div>
                  </div>

                  {/* Preamble */}
                  {doc.vertrag.praeambel && (
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-800">Präambel</h2>
                      <p className="text-gray-700 leading-relaxed">{doc.vertrag.praeambel}</p>
                    </div>
                  )}

                  {/* Definitions */}
                  {doc.vertrag.definitionen.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-800">Definitionen</h2>
                      <div className="space-y-4">
                        {doc.vertrag.definitionen.map(def => (
                          <div key={def.id} className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 mb-2">{def.begriff}</h4>
                            <p className="text-gray-700 text-sm">{def.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contract Sections */}
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Vertragsbestimmungen</h2>
                    <div className="space-y-6">
                      {doc.vertrag.abschnitte.map(abschnitt => (
                        <div key={abschnitt.id} className="border-l-4 border-blue-500 pl-4">
                          <h3 className="text-xl font-semibold mb-3 text-gray-800">
                            {abschnitt.zeichen} {abschnitt.titel}
                          </h3>
                          <div className="space-y-3">
                            {abschnitt.klauseln.map(klausel => (
                              <div key={klausel.id} className="text-gray-700">
                                {klausel.absatz && (
                                  <span className="font-medium mr-2">{klausel.absatz}</span>
                                )}
                                <span>{klausel.text}</span>
                                {klausel.unterpunkte && klausel.unterpunkte.length > 0 && (
                                  <ul className="ml-8 mt-2 space-y-1">
                                    {klausel.unterpunkte.map(punkt => (
                                      <li key={punkt.id} className="list-disc">
                                        {punkt.text}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Annexes */}
                  {doc.anlagen.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-800">Anlagen</h2>
                      <div className="space-y-4">
                        {doc.anlagen.map(anlage => (
                          <div key={anlage.id} className="bg-gray-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-800 mb-2">{anlage.titel}</h4>
                            {anlage.referenzDatei && (
                              <p className="text-sm text-gray-600 mb-2">
                                Datei: {anlage.referenzDatei}
                              </p>
                            )}
                            {anlage.raeume && anlage.raeume.length > 0 && (
                              <div className="mt-3">
                                <p className="text-sm font-medium mb-2">Räume:</p>
                                <table className="w-full text-sm">
                                  <thead className="bg-gray-100">
                                    <tr>
                                      <th className="text-left p-2">Raum</th>
                                      <th className="text-left p-2">Nutzung</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {anlage.raeume.map((raum, idx) => (
                                      <tr key={idx} className="border-t">
                                        <td className="p-2">{raum.raum}</td>
                                        <td className="p-2">{raum.nutzung}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Attachments */}
                  {doc.anhaenge.length > 0 && (
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold mb-4 text-gray-800">Anhänge</h2>
                      <ul className="space-y-2">
                        {doc.anhaenge.map(anhang => (
                          <li
                            key={anhang.id}
                            className="bg-gray-50 p-3 rounded flex justify-between items-center"
                          >
                            <span className="font-medium">{anhang.label}</span>
                            <span className="text-sm text-gray-600">{anhang.pfad}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="mb-8 bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 text-gray-700">
                      Rechtliche Hinweise
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="font-medium">Anwendbares Recht:</span>{' '}
                        {doc.metadaten.anwendbaresRecht}
                      </div>
                      <div>
                        <span className="font-medium">Gerichtsstand:</span>{' '}
                        {doc.metadaten.gerichtsstand}
                      </div>
                      <div>
                        <span className="font-medium">Unterzeichnungsort:</span>{' '}
                        {doc.metadaten.unterzeichnungsort}
                      </div>
                      <div>
                        <span className="font-medium">Unterzeichnungsdatum:</span>{' '}
                        {doc.metadaten.unterzeichnungsdatum}
                      </div>
                    </div>
                  </div>

                  {/* Signatures */}
                  {doc.vertrag.unterschriften.length > 0 && (
                    <div className="mt-12 pt-8 border-t-2 border-gray-300">
                      <h2 className="text-2xl font-bold mb-6 text-gray-800">Unterschriften</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {doc.vertrag.unterschriften.map((unterschrift, idx) => (
                          <div key={idx} className="text-center">
                            <p className="font-semibold mb-2">{unterschrift.bezeichnung}</p>
                            <div className="border-t-2 border-gray-400 mt-16 pt-2">
                              <p className="font-medium">{unterschrift.name}</p>
                              <p className="text-sm text-gray-600">
                                {unterschrift.ort}, {unterschrift.datum}
                              </p>
                            </div>
                            {unterschrift.signaturBild && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={unterschrift.signaturBild}
                                alt={`Unterschrift ${unterschrift.name}`}
                                className="mx-auto mt-2 max-h-16"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractBuilderPage;

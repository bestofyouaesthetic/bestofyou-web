'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

interface VersionInfo {
  nummer: string;
  datum: string;
  aenderungsprotokoll: string[];
}

interface Dokument {
  id: string;
  titel: string;
  untertitel?: string;
  status?: string;
  sprache?: string;
  wasserzeichen?: string;
  version?: VersionInfo;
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
  id: string;
  bezeichnung: string;
  nutzung: string;
  flaeche?: string;
  ausstattung?: string[];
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
  dokumentTyp?: 'vertrag' | 'anlage';
  dokument: Dokument;
  parteien?: Parteien;
  metadaten?: Metadaten;
  variablen?: Variablen;
  vertrag?: Vertrag;
  anlagen?: Anlage[];
  anhaenge?: Anhang[];
}

interface ContractSchema {
  documents: Document[];
}

interface ContractIndex {
  id: string;
  name: string;
  folder?: string;
  variables: Record<string, string>;
}

interface ContractsIndex {
  contracts: ContractIndex[];
}

const ContractBuilderContent = () => {
  const searchParams = useSearchParams();
  const [contractData, setContractData] = useState<ContractSchema | null>(null);
  const [jsonInput, setJsonInput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [availableContracts, setAvailableContracts] = useState<ContractIndex[]>([]);
  const [selectedContractId, setSelectedContractId] = useState<string>('');
  const [activeDocId, setActiveDocId] = useState<string>('');
  const documentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Load available contracts on mount
  useEffect(() => {
    const loadContractsIndex = async () => {
      try {
        const response = await fetch('/contracts/contracts.json');
        if (response.ok) {
          const data: ContractsIndex = await response.json();
          setAvailableContracts(data.contracts);
        }
      } catch (err) {
        console.error('Failed to load contracts index:', err);
      }
    };
    loadContractsIndex();
  }, []);

  // Load contract from URL parameter
  useEffect(() => {
    const contractId = searchParams.get('contract');
    if (contractId && availableContracts.length > 0) {
      const contract = availableContracts.find(c => c.id === contractId);
      if (contract) {
        setSelectedContractId(contractId);
        generateContractFromTemplate(contract);
      }
    }
  }, [searchParams, availableContracts]);

  const generateContractFromTemplate = async (doctorData: ContractIndex) => {
    setLoading(true);
    setError('');
    try {
      // If folder is specified, load directly from folder
      if (doctorData.folder) {
        const response = await fetch(`/contracts/${doctorData.folder}/contract.json`);
        if (!response.ok) {
          throw new Error('Contract file not found');
        }
        const contractData: ContractSchema = await response.json();
        setContractData(contractData);
        setJsonInput(JSON.stringify(contractData, null, 2));
        if (contractData.documents.length > 0) {
          setActiveDocId(contractData.documents[0].dokument.id);
        }
        setLoading(false);
        return;
      }

      // Load template
      const templateResponse = await fetch('/contracts/template.json');
      if (!templateResponse.ok) {
        throw new Error('Template file not found');
      }
      let templateText = await templateResponse.text();

      // Add current date and document ID to variables
      const currentDate = new Date().toLocaleDateString('de-DE', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });

      const allVariables = {
        ...doctorData.variables,
        CURRENT_DATE: currentDate,
        DOCUMENT_ID: `BV-2025-${doctorData.id}`,
      };

      // Replace all placeholders
      Object.entries(allVariables).forEach(([key, value]) => {
        const regex = new RegExp(`{{${key}}}`, 'g');
        templateText = templateText.replace(regex, value);
      });

      // Parse the processed template
      const contractData: ContractSchema = JSON.parse(templateText);

      // Convert string numbers to actual numbers for laufzeitMonate and kuendigungsfristMonate
      contractData.documents.forEach(doc => {
        if (doc.variablen) {
          const laufzeit = doc.variablen.laufzeitMonate;
          if (typeof laufzeit === 'string') {
            doc.variablen.laufzeitMonate = parseInt(laufzeit, 10);
          }
          const kuendigungsfrist = doc.variablen.kuendigungsfristMonate;
          if (typeof kuendigungsfrist === 'string') {
            doc.variablen.kuendigungsfristMonate = parseInt(kuendigungsfrist, 10);
          }
        }
      });

      setContractData(contractData);
      setJsonInput(JSON.stringify(contractData, null, 2));
      if (contractData.documents.length > 0) {
        setActiveDocId(contractData.documents[0].dokument.id);
      }
    } catch (err) {
      setError(
        `Failed to generate contract: ${err instanceof Error ? err.message : 'Unknown error'}`
      );
      setContractData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadContract = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setContractData(parsed);
      setError('');
      if (parsed.documents && parsed.documents.length > 0) {
        setActiveDocId(parsed.documents[0].dokument.id);
      }
    } catch {
      setError('Invalid JSON format. Please check your input.');
      setContractData(null);
    }
  };

  const scrollToDocument = (docId: string) => {
    setActiveDocId(docId);

    // Use requestAnimationFrame to ensure DOM is fully rendered
    requestAnimationFrame(() => {
      const element = documentRefs.current[docId];

      if (element) {
        const offset = 120; // Increased offset for better visibility
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        // Fine-tune position after scrollIntoView
        setTimeout(() => {
          window.scrollBy({
            top: -offset,
            behavior: 'smooth',
          });
        }, 100);
      }
    });
  };

  // Update active document on scroll
  useEffect(() => {
    if (!contractData) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (const doc of contractData.documents) {
        const element = documentRefs.current[doc.dokument.id];
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;

          if (scrollPosition >= absoluteTop && scrollPosition < absoluteBottom) {
            setActiveDocId(doc.dokument.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [contractData]);

  const handleContractSelect = (contractId: string) => {
    const contract = availableContracts.find(c => c.id === contractId);
    if (contract) {
      setSelectedContractId(contractId);
      generateContractFromTemplate(contract);
      // Update URL
      window.history.pushState({}, '', `/contract-builder?contract=${contractId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">Contract Builder</h1>

        {/* Contract Selector */}
        {availableContracts.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Select Contract</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {availableContracts.map(contract => (
                <button
                  key={contract.id}
                  onClick={() => handleContractSelect(contract.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedContractId === contract.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <div className="font-semibold text-gray-800">{contract.name}</div>
                  <div className="text-sm text-gray-600 mt-1">{contract.id}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 px-4 py-3 rounded mb-8">
            Loading contract...
          </div>
        )}

        {/* Manual Input Section */}
        <details className="bg-white rounded-lg shadow-md p-6 mb-8">
          <summary className="text-2xl font-semibold mb-4 text-gray-800 cursor-pointer">
            Manual JSON Input (Optional)
          </summary>
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Edit or Paste JSON Contract Schema
              </label>
              <textarea
                value={jsonInput}
                onChange={e => setJsonInput(e.target.value)}
                className="w-full h-48 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Paste your contract JSON here or select a contract above..."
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
                Load from JSON
              </button>
              <button
                onClick={() => {
                  setJsonInput('');
                  setContractData(null);
                  setError('');
                  setSelectedContractId('');
                }}
                className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
              >
                Clear
              </button>
            </div>
          </div>
        </details>

        {/* Contract Preview Section */}
        {contractData && (
          <div className="flex gap-8">
            {/* Left Sidebar Navigation */}
            <aside className="w-64 flex-shrink-0 sticky top-4 self-start h-[calc(100vh-6rem)] overflow-y-auto">
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-lg mb-4 text-gray-800">Documents</h3>
                <nav className="space-y-2">
                  {contractData.documents.map((doc, docIndex) => (
                    <button
                      key={doc.dokument.id}
                      onClick={() => scrollToDocument(doc.dokument.id)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                        activeDocId === doc.dokument.id
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <span className="flex-shrink-0 font-semibold">{docIndex + 1}.</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm leading-tight break-words">
                            {doc.dokument.titel}
                          </div>
                          {doc.dokument.untertitel && (
                            <div className="text-xs mt-1 opacity-80 break-words">
                              {doc.dokument.untertitel}
                            </div>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 space-y-12 min-w-0">
              {contractData.documents.map((doc, docIndex) => (
                <div
                  key={doc.dokument.id}
                  ref={el => {
                    documentRefs.current[doc.dokument.id] = el;
                  }}
                  className="bg-white rounded-lg shadow-md p-8"
                >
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
                      {doc.dokument.version && (
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>Version: {doc.dokument.version.nummer}</span>
                          {doc.dokument.status && <span>Status: {doc.dokument.status}</span>}
                          <span>Datum: {doc.dokument.version.datum}</span>
                        </div>
                      )}
                      {doc.dokument.wasserzeichen && (
                        <div className="mt-4 text-red-500 font-bold text-2xl opacity-30">
                          {doc.dokument.wasserzeichen}
                        </div>
                      )}
                    </div>

                    {/* Check if this is an Anlage (simplified view) or full contract */}
                    {doc.dokumentTyp === 'anlage' ? (
                      /* Simplified Anlage View - Only show annexes (table + image) */
                      <>
                        {/* Annexes for Anlage */}
                        {doc.anlagen && doc.anlagen.length > 0 && (
                          <div className="mb-8">
                            {doc.anlagen.map(anlage => (
                              <div key={anlage.id} className="bg-gray-50 p-6 rounded-lg">
                                {anlage.raeume && anlage.raeume.length > 0 && (
                                  <div className="mb-6">
                                    <table className="w-full text-sm bg-white rounded border border-gray-200">
                                      <thead className="bg-gray-100">
                                        <tr>
                                          <th className="text-left p-3 border-b font-semibold">
                                            Raum
                                          </th>
                                          <th className="text-left p-3 border-b font-semibold">
                                            Nutzung
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {anlage.raeume.map((raum, idx) => (
                                          <tr
                                            key={idx}
                                            className="border-b last:border-b-0 hover:bg-gray-50"
                                          >
                                            <td className="p-3">{raum.bezeichnung}</td>
                                            <td className="p-3">{raum.nutzung}</td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}
                                {anlage.referenzDatei && (
                                  <div className="mt-6">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={`/contracts/${selectedContractId}/${anlage.referenzDatei}`}
                                      alt={anlage.titel}
                                      className="w-full max-w-4xl border border-gray-300 rounded-lg shadow-md"
                                    />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      /* Full Contract View - Show everything */
                      <>
                        {/* Parties Section */}
                        {doc.parteien && (
                          <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">
                              Vertragsparteien
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* Betreiber */}
                              <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-lg mb-2 text-gray-700">
                                  Betreiber
                                </h3>
                                <p className="font-medium">{doc.parteien.anbieter.rechtsname}</p>
                                {doc.parteien.anbieter.marke && (
                                  <p className="text-sm text-gray-600">
                                    {doc.parteien.anbieter.marke}
                                  </p>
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
                                <h3 className="font-semibold text-lg mb-2 text-gray-700">
                                  Belegarzt
                                </h3>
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
                        )}

                        {/* Variables Section */}
                        {doc.variablen && (
                          <div className="mb-8 bg-blue-50 p-4 rounded-lg">
                            <h3 className="font-semibold text-lg mb-3 text-gray-700">
                              Vertragsdaten
                            </h3>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="font-medium">Standort:</span>{' '}
                                {doc.variablen.standort}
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
                                <span className="font-medium">Währung:</span>{' '}
                                {doc.variablen.waehrung}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Preamble */}
                        {doc.vertrag?.praeambel && (
                          <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">Präambel</h2>
                            <p className="text-gray-700 leading-relaxed">{doc.vertrag.praeambel}</p>
                          </div>
                        )}

                        {/* Definitions */}
                        {doc.vertrag?.definitionen && doc.vertrag.definitionen.length > 0 && (
                          <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">Definitionen</h2>
                            <div className="space-y-4">
                              {doc.vertrag.definitionen.map(def => (
                                <div key={def.id} className="bg-gray-50 p-4 rounded-lg">
                                  <h4 className="font-semibold text-gray-800 mb-2">
                                    {def.begriff}
                                  </h4>
                                  <p className="text-gray-700 text-sm">{def.text}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Contract Sections */}
                        {doc.vertrag?.abschnitte && (
                          <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                              Vertragsbestimmungen
                            </h2>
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
                        )}

                        {/* Annexes */}
                        {doc.anlagen && doc.anlagen.length > 0 && (
                          <div className="mb-8">
                            <h2 className="text-2xl font-bold mb-4 text-gray-800">Anlagen</h2>
                            <div className="space-y-4">
                              {doc.anlagen.map(anlage => (
                                <div key={anlage.id} className="bg-gray-50 p-4 rounded-lg">
                                  <h4 className="font-semibold text-gray-800 mb-2">
                                    {anlage.titel}
                                  </h4>
                                  {anlage.raeume && anlage.raeume.length > 0 && (
                                    <div className="mt-3 mb-4">
                                      <p className="text-sm font-medium mb-2">Raumaufteilung:</p>
                                      <table className="w-full text-sm bg-white rounded border border-gray-200">
                                        <thead className="bg-gray-100">
                                          <tr>
                                            <th className="text-left p-3 border-b font-semibold">
                                              Raum
                                            </th>
                                            <th className="text-left p-3 border-b font-semibold">
                                              Nutzung
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {anlage.raeume.map((raum, idx) => (
                                            <tr
                                              key={idx}
                                              className="border-b last:border-b-0 hover:bg-gray-50"
                                            >
                                              <td className="p-3">{raum.bezeichnung}</td>
                                              <td className="p-3">{raum.nutzung}</td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  )}
                                  {anlage.referenzDatei && (
                                    <div className="mt-4">
                                      <p className="text-sm font-medium mb-2">Grundriss:</p>
                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                      <img
                                        src={`/contracts/${selectedContractId}/${anlage.referenzDatei}`}
                                        alt={anlage.titel}
                                        className="w-full max-w-4xl border border-gray-300 rounded-lg shadow-md"
                                      />
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Attachments */}
                        {doc.anhaenge && doc.anhaenge.length > 0 && (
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
                        {doc.metadaten && (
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
                        )}

                        {/* Signatures */}
                        {doc.vertrag?.unterschriften && doc.vertrag.unterschriften.length > 0 && (
                          <div className="mt-12 pt-8 border-t-2 border-gray-300">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">
                              Unterschriften
                            </h2>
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
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ContractBuilderPage = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading contract builder...</p>
          </div>
        </div>
      }
    >
      <ContractBuilderContent />
    </Suspense>
  );
};

export default ContractBuilderPage;

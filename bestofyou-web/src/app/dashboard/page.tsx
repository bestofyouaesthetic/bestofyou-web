'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useLocalStorage } from '@/hooks/useLocalStorage';

const USER_LINKS_KEY = 'secretariat.userLinks.v1';

interface DashboardLink {
  id: string;
  title: string;
  url: string;
  category?: string;
  source?: 'default' | 'user' | 'modified';
  _removed?: boolean;
}

function genId(): string {
  return 'user-' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

export default function DashboardPage() {
  const [defaultLinks, setDefaultLinks] = useState<DashboardLink[]>([]);
  const [userLinks, setUserLinks] = useLocalStorage<DashboardLink[]>(USER_LINKS_KEY, []);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState('');
  const [modalUrl, setModalUrl] = useState('');
  const [modalCategory, setModalCategory] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'links' | 'formulare'>('formulare');

  // Load default links
  useEffect(() => {
    fetch('/dashboard-links.json')
      .then(res => res.json())
      .then((data: DashboardLink[]) => {
        const links = data.map(link => ({
          ...link,
          source: 'default' as const,
          id: link.id.startsWith('default-') ? link.id : `default-${link.id}`,
        }));
        setDefaultLinks(links);
      })
      .catch(err => console.error('Failed to load default links:', err));
  }, []);

  // Merge default and user links
  const allLinks = useMemo(() => {
    const merged = [...defaultLinks];
    userLinks.forEach(userLink => {
      const idx = merged.findIndex(l => l.id === userLink.id);
      if (idx >= 0) {
        merged[idx] = { ...userLink, source: 'modified' };
      } else {
        merged.push(userLink);
      }
    });
    return merged.filter(l => !l._removed);
  }, [defaultLinks, userLinks]);

  // Filter links by search query
  const filteredLinks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let links = allLinks;

    if (selectedCategory) {
      links = links.filter(l => (l.category || 'Uncategorized') === selectedCategory);
    }

    if (q) {
      links = links.filter(
        l =>
          (l.title || '').toLowerCase().includes(q) ||
          (l.url || '').toLowerCase().includes(q) ||
          (l.category || '').toLowerCase().includes(q)
      );
    }

    return links;
  }, [allLinks, searchQuery, selectedCategory]);

  // Get categories
  const categories = useMemo(() => {
    const cats = [...new Set(allLinks.map(l => l.category || 'Uncategorized'))];
    return cats.sort();
  }, [allLinks]);

  const openLink = (url: string) => {
    const safe = url.startsWith('http') ? url : 'https://' + url;
    window.open(safe, '_blank');
  };

  const handleAddLink = () => {
    setEditId(null);
    setModalTitle('');
    setModalUrl('');
    setModalCategory('');
    setIsModalOpen(true);
  };

  const handleEditLink = (link: DashboardLink) => {
    setEditId(link.id);
    setModalTitle(link.title);
    setModalUrl(link.url);
    setModalCategory(link.category || '');
    setIsModalOpen(true);
  };

  const handleSaveLink = () => {
    const title = modalTitle.trim() || modalUrl.trim();
    let url = modalUrl.trim();
    const category = modalCategory.trim();

    if (!url) {
      alert('Please provide a URL');
      return;
    }

    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }

    const newUserLinks = [...userLinks];

    if (editId) {
      // Editing existing link
      const newLink: DashboardLink = {
        id: editId,
        title,
        url,
        category,
        source: 'user',
      };

      const idx = newUserLinks.findIndex(l => l.id === editId);
      if (idx >= 0) {
        newUserLinks[idx] = newLink;
      } else {
        newUserLinks.push(newLink);
      }
    } else {
      // Adding new link
      newUserLinks.push({
        id: genId(),
        title,
        url,
        category,
        source: 'user',
      });
    }

    setUserLinks(newUserLinks);
    setIsModalOpen(false);
  };

  const handleRemoveLink = (id: string) => {
    if (!confirm('Remove this link?')) return;

    const newUserLinks = [...userLinks];

    if (id.startsWith('default-')) {
      // Add a "removed" marker for default links
      const removed: DashboardLink = { id, title: '', url: '', _removed: true, source: 'user' };
      const existing = newUserLinks.findIndex(l => l.id === id);
      if (existing >= 0) {
        newUserLinks[existing] = removed;
      } else {
        newUserLinks.push(removed);
      }
    } else {
      // Remove user-created link
      const idx = newUserLinks.findIndex(l => l.id === id);
      if (idx >= 0) {
        newUserLinks.splice(idx, 1);
      }
    }

    setUserLinks(newUserLinks);
  };

  const handleExport = () => {
    const exportLinks = userLinks.filter(l => !l._removed);
    const data = JSON.stringify(exportLinks, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'secretariat-user-links.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    if (exportLinks.length > 0) {
      alert(`Exported ${exportLinks.length} custom/edited links for manual migration`);
    } else {
      alert('No custom links to export');
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        document.getElementById('search')?.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('search')?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F9F9] font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="cursor-pointer hover:opacity-80 transition-opacity">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo_canva.svg"
              alt="Best of You Logo"
              className="h-12 md:h-14 filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86"
            />
          </Link>
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-semibold text-[#7A4D32] tracking-tight">
              Secretariat Dashboard
            </h1>
            <p className="text-xs text-[#5F5F5F] font-light">Internal Management System</p>
          </div>
        </div>
      </header>

      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-[1600px] mx-auto px-8">
          <nav className="flex gap-8" role="tablist">
            <button
              role="tab"
              aria-selected={activeTab === 'links'}
              onClick={() => setActiveTab('links')}
              className={`px-4 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === 'links'
                  ? 'border-[#A89B6F] text-[#7A4D32]'
                  : 'border-transparent text-gray-600 hover:text-[#7A4D32] hover:border-gray-300'
              }`}
            >
              🔗 Links
            </button>
            <button
              role="tab"
              aria-selected={activeTab === 'formulare'}
              onClick={() => setActiveTab('formulare')}
              className={`px-4 py-4 text-sm font-medium border-b-2 transition-all duration-200 ${
                activeTab === 'formulare'
                  ? 'border-[#A89B6F] text-[#7A4D32]'
                  : 'border-transparent text-gray-600 hover:text-[#7A4D32] hover:border-gray-300'
              }`}
            >
              📋 Formulare
            </button>
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-[1600px] mx-auto px-8 py-8">
        {/* Links Tab */}
        {activeTab === 'links' && (
          <>
            {/* Search and Actions Bar */}
            <div className="mb-6 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <input
                id="search"
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#A89B6F] focus:border-[#A89B6F] transition-all duration-200"
                placeholder="Search links or categories..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <button
                  onClick={handleAddLink}
                  className="px-6 py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm md:text-base"
                >
                  + Add Link
                </button>
                <button
                  onClick={handleExport}
                  className="px-6 py-3 bg-[#c7a97c] text-white font-medium rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors duration-200 text-sm md:text-base"
                >
                  Export JSON
                </button>
              </div>
            </div>

            {/* Password Notice */}
            <div className="px-6 py-3 rounded-lg text-center text-sm">
              🔐 <strong>Password Access:</strong> Use{' '}
              <a
                href="https://bitwarden.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:text-[#7A4D32]"
              >
                bitwarden.com
              </a>{' '}
              with <strong>bestofyou.aesthetic@gmail.com</strong> + password (handled by admin
              personally)
            </div>

            <main className="flex flex-col md:flex-row gap-6">
              {/* Sidebar */}
              <aside className="w-full md:w-64 bg-white p-5 rounded-lg border border-gray-200 shadow-sm md:sticky md:top-28 h-fit">
                <h2 className="text-base font-semibold text-[#7A4D32] uppercase tracking-wide mb-4 pb-3 border-b border-gray-200">
                  Categories
                </h2>
                <ul className="space-y-2">
                  <li
                    onClick={() => setSelectedCategory(null)}
                    className="px-3 py-2.5 rounded-lg bg-[#F9F9F9] border border-transparent cursor-pointer text-gray-600 text-sm font-medium transition-all duration-200 hover:bg-[#A89B6F] hover:text-white"
                  >
                    All ({allLinks.length})
                  </li>
                  {categories.map(cat => {
                    const count = allLinks.filter(
                      l => (l.category || 'Uncategorized') === cat
                    ).length;
                    return (
                      <li
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className="px-3 py-2.5 rounded-lg bg-[#F9F9F9] border border-transparent cursor-pointer text-gray-600 text-sm font-medium transition-all duration-200 hover:bg-[#A89B6F] hover:text-white"
                      >
                        {cat} ({count})
                      </li>
                    );
                  })}
                </ul>
              </aside>

              {/* Links Area */}
              <section className="flex-1 min-w-0">
                <div className="space-y-3">
                  {filteredLinks.length === 0 ? (
                    <p className="text-center py-16 text-gray-600 font-light">
                      No links yet. Use + Add Link to create one.
                    </p>
                  ) : (
                    filteredLinks.map(link => {
                      const isEditable = link.source === 'user' || link.source === 'modified';

                      return (
                        <div
                          key={link.id}
                          className="bg-white p-4 rounded-lg border border-gray-200 border-l-4 border-l-transparent hover:border-l-[#A89B6F] transition-all duration-200 shadow-sm hover:shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                        >
                          <div className="flex-1 min-w-0 flex flex-col md:flex-row items-start md:items-center gap-4">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2 flex-wrap">
                                {link.title}
                                {link.source === 'user' && (
                                  <span className="inline-block px-2 py-0.5 bg-[#A89B6F] text-white rounded text-[10px] font-semibold uppercase tracking-wide">
                                    CUSTOM
                                  </span>
                                )}
                                {link.source === 'modified' && (
                                  <span className="inline-block px-2 py-0.5 bg-[#7A4D32] text-white rounded text-[10px] font-semibold uppercase tracking-wide">
                                    EDITED
                                  </span>
                                )}
                              </h3>
                              <p
                                className="text-xs text-gray-600 truncate font-light"
                                title={link.url}
                              >
                                {link.url}
                              </p>
                            </div>
                            <span className="inline-block px-2 py-1 bg-[#F9F9F9] border border-gray-200 rounded text-[11px] text-gray-600 font-medium">
                              {link.category || 'Uncategorized'}
                            </span>
                          </div>
                          <div className="flex gap-2 items-center flex-shrink-0 self-end md:self-auto">
                            <button
                              onClick={() => openLink(link.url)}
                              className="px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200"
                            >
                              Open
                            </button>
                            {isEditable && (
                              <>
                                <button
                                  onClick={() => handleEditLink(link)}
                                  className="px-3 py-2 border border-gray-300 text-gray-600 text-xs font-medium rounded-lg hover:bg-[#F9F9F9] hover:border-[#A89B6F] hover:text-[#7A4D32] transition-all duration-200"
                                >
                                  Edit
                                </button>
                                <button
                                  onClick={() => handleRemoveLink(link.id)}
                                  className="px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-lg hover:bg-red-600 transition-colors duration-200"
                                >
                                  Remove
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            </main>
          </>
        )}

        {/* Formulare Tab */}
        {activeTab === 'formulare' && (
          <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 tracking-tight">
              Patientenformulare
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <a
                href="/dashboard/formulare/patientenaufnahmebogen"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F9F9F9] p-6 rounded-lg border border-gray-200 cursor-pointer transition-all hover:border-[#A89B6F] hover:shadow-md text-center block"
              >
                <div className="text-5xl mb-3">📄</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Patientenaufnahmebogen</h3>
                <p className="text-sm text-gray-700 font-light mb-3">Aufnahme neuer Patienten</p>
                <span className="inline-block px-3 py-1 bg-[#A89B6F] text-white rounded-full text-xs font-medium">
                  1 Seite
                </span>
              </a>
              <a
                href="/dashboard/formulare/behandlungsplan"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F9F9F9] p-6 rounded-lg border border-gray-200 cursor-pointer transition-all hover:border-[#A89B6F] hover:shadow-md text-center block"
              >
                <div className="text-5xl mb-3">📋</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Behandlungsplan</h3>
                <p className="text-sm text-gray-700 font-light mb-3">
                  Detaillierter Behandlungsplan
                </p>
                <span className="inline-block px-3 py-1 bg-[#A89B6F] text-white rounded-full text-xs font-medium">
                  2 Seiten
                </span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-5"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white p-7 rounded-lg w-full max-w-md border border-gray-200 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 tracking-tight">
              {editId ? 'Edit Link' : 'Add Link'}
            </h3>
            <label className="block mb-4">
              <span className="block text-sm font-medium text-gray-600 mb-1.5">Title</span>
              <input
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#A89B6F] focus:border-[#A89B6F] transition-all duration-200"
                value={modalTitle}
                onChange={e => setModalTitle(e.target.value)}
              />
            </label>
            <label className="block mb-4">
              <span className="block text-sm font-medium text-gray-600 mb-1.5">URL</span>
              <input
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#A89B6F] focus:border-[#A89B6F] transition-all duration-200"
                value={modalUrl}
                onChange={e => setModalUrl(e.target.value)}
              />
            </label>
            <label className="block mb-6">
              <span className="block text-sm font-medium text-gray-600 mb-1.5">
                Category (optional)
              </span>
              <input
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#A89B6F] focus:border-[#A89B6F] transition-all duration-200"
                value={modalCategory}
                onChange={e => setModalCategory(e.target.value)}
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                onClick={handleSaveLink}
                className="px-6 py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm md:text-base"
              >
                Save
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 border border-gray-300 text-gray-600 font-medium rounded-lg hover:bg-[#F9F9F9] hover:border-[#A89B6F] hover:text-[#7A4D32] transition-all duration-200 text-sm md:text-base"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

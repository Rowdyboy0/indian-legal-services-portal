import React, { useState } from 'react';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { CaseList } from './components/CaseList';
import { CauseListDownloader } from './components/CauseListDownloader';
import { NewsFeed } from './components/NewsFeed';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { Case } from './types';
import { getCases } from './services/apiService';
import { useCascadingSelects } from './hooks/useCascadingSelects';
import CourtSelector from './components/CourtSelector';

function App() {
  const { data, selected, setters, loading, actions } = useCascadingSelects();
  const [cases, setCases] = useState<Case[]>([]);
  const [isCaseLoading, setIsCaseLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!selected.selectedCourtComplex) return;
    setIsCaseLoading(true);
    setHasSearched(true);
    const fetchedCases = await getCases(selected.selectedCourtComplex);
    setCases(fetchedCases);
    setIsCaseLoading(false);
  };

  return (
    <div className="relative min-h-screen bg-gray-50 font-sans text-gray-800 overflow-hidden">
      <BackgroundAnimation />
      <main className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        <Header />
        <div className="space-y-12">
          {/* Static court selector for demo/testing */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-2">Static Court Selector (Demo)</h2>
            <CourtSelector />
          </div>

          {/* Main dynamic search form */}
          <SearchForm
            data={data}
            selected={selected}
            setters={setters}
            loading={loading}
            onSearch={handleSearch}
            isSearching={isCaseLoading}
          />

          <CaseList
            cases={cases}
            isLoading={isCaseLoading}
            hasSearched={hasSearched}
          />

          <CauseListDownloader
            data={data}
            selected={selected}
            setters={setters}
            loading={loading}
            actions={actions}
          />

          <NewsFeed />
        </div>
      </main>
      <footer className="relative z-10 text-center py-4 mt-8">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Indian Legal Services Portal. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
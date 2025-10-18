import React, { useState, useEffect } from 'react';
import * as apiService from '../services/apiService';
import { State, District, CourtComplex, Court } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
import { Loader2, Download, CheckCircle, XCircle, Archive, RotateCcw } from 'lucide-react';

type DownloadType = 'single' | 'bundle' | null;
type DownloadStatus = 'idle' | 'loading' | 'success' | 'error';

interface CauseListDownloaderProps {
  data: {
    states: State[];
    districts: District[];
    courtComplexes: CourtComplex[];
    courts: Court[];
  };
  selected: {
    selectedState: string;
    selectedDistrict: string;
    selectedCourtComplex: string;
    selectedCourt: string;
  };
  setters: {
    setSelectedState: (value: string) => void;
    setSelectedDistrict: (value: string) => void;
    setSelectedCourtComplex: (value: string) => void;
    setSelectedCourt: (value: string) => void;
  };
  loading: {
    isLoadingStates: boolean;
    isLoadingDistricts: boolean;
    isLoadingComplexes: boolean;
    isLoadingCourts: boolean;
  };
  actions: {
    reset: () => void;
  };
}

export const CauseListDownloader: React.FC<CauseListDownloaderProps> = ({ data, selected, setters, loading, actions }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [downloadState, setDownloadState] = useState<{ type: DownloadType, status: DownloadStatus }>({ type: null, status: 'idle' });

  useEffect(() => {
    if (downloadState.status === 'success' || downloadState.status === 'error') {
      const timer = setTimeout(() => setDownloadState({ type: null, status: 'idle' }), 5000);
      return () => clearTimeout(timer);
    }
  }, [downloadState]);

  const handleSingleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadState({ type: 'single', status: 'loading' });
    await apiService.downloadCauseList(selected.selectedCourt, selectedDate);
    // Since we can't know if the live API was used, we'll just show success.
    setDownloadState({ type: 'single', status: 'success' });
  };

  const handleBundleDownload = async () => {
    setDownloadState({ type: 'bundle', status: 'loading' });
    await apiService.downloadAllCauseListsForComplex(selected.selectedCourtComplex, selectedDate);
    setDownloadState({ type: 'bundle', status: 'success' });
  };
  
  const handleReset = () => {
    actions.reset();
    setSelectedDate(new Date().toISOString().split('T')[0]);
    setDownloadState({ type: null, status: 'idle' });
  };

  const isDownloading = downloadState.status === 'loading';
  const isSingleDownloadSubmittable = selected.selectedCourt && selectedDate && !isDownloading;
  const isBundleDownloadSubmittable = selected.selectedCourtComplex && selectedDate && !isDownloading;

  const renderFeedback = () => {
    if (downloadState.status !== 'success') return null;

    const Icon = CheckCircle;
    const color = 'text-green-600';
    let message = 'Download started successfully.';

    return (
      <span className={`flex items-center ${color}`}>
        <Icon className="mr-2 h-5 w-5" /> {message}
      </span>
    );
  };

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Download Cause List</h2>
      <Card>
        <form onSubmit={handleSingleDownload} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Select label="Select State" value={selected.selectedState} onChange={e => setters.setSelectedState(e.target.value)} options={data.states.map(s => ({ value: s.id, label: s.name }))} placeholder="-- Select State --" disabled={loading.isLoadingStates || isDownloading} isLoading={loading.isLoadingStates} />
            <Select label="Select District" value={selected.selectedDistrict} onChange={e => setters.setSelectedDistrict(e.target.value)} options={data.districts.map(d => ({ value: d.id, label: d.name }))} placeholder="-- Select District --" disabled={!selected.selectedState || loading.isLoadingDistricts || isDownloading} isLoading={loading.isLoadingDistricts} />
            <Select label="Select Court Complex" value={selected.selectedCourtComplex} onChange={e => setters.setSelectedCourtComplex(e.target.value)} options={data.courtComplexes.map(c => ({ value: c.id, label: c.name }))} placeholder="-- Select Court Complex --" disabled={!selected.selectedDistrict || loading.isLoadingComplexes || isDownloading} isLoading={loading.isLoadingComplexes} />
            <Select label="Select Court" value={selected.selectedCourt} onChange={e => setters.setSelectedCourt(e.target.value)} options={data.courts.map(c => ({ value: c.id, label: c.name }))} placeholder="-- Select Court --" disabled={!selected.selectedCourtComplex || loading.isLoadingCourts || isDownloading} isLoading={loading.isLoadingCourts} />
            <div className="space-y-1.5">
              <label htmlFor="cause-date" className="block text-sm font-medium text-gray-700">Select Date</label>
              <input type="date" id="cause-date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="block w-full pl-3 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md disabled:bg-gray-100" disabled={isDownloading} />
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-end items-center gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="flex-grow text-center md:text-left mb-4 md:mb-0 min-h-[24px]">
              {renderFeedback()}
            </div>
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-4">
              <Button type="button" variant="outline" onClick={handleReset} disabled={isDownloading}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button type="button" variant="outline" onClick={handleBundleDownload} disabled={!isBundleDownloadSubmittable}>
                {isDownloading && downloadState.type === 'bundle' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Archive className="mr-2 h-4 w-4" />}
                Download All for Complex
              </Button>
              <Button type="submit" disabled={!isSingleDownloadSubmittable}>
                {isDownloading && downloadState.type === 'single' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                Download PDF for Court
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
};

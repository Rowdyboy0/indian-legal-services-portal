import React from 'react';
import { State, District, CourtComplex } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Select } from './ui/Select';
import { Loader2 } from 'lucide-react';

interface SearchFormProps {
  data: {
    states: State[];
    districts: District[];
    courtComplexes: CourtComplex[];
  };
  selected: {
    selectedState: string;
    selectedDistrict: string;
    selectedCourtComplex: string;
  };
  setters: {
    setSelectedState: (value: string) => void;
    setSelectedDistrict: (value: string) => void;
    setSelectedCourtComplex: (value: string) => void;
  };
  loading: {
    isLoadingStates: boolean;
    isLoadingDistricts: boolean;
    isLoadingComplexes: boolean;
  };
  onSearch: () => void;
  isSearching: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({ data, selected, setters, loading, onSearch, isSearching }) => {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selected.selectedCourtComplex) {
      onSearch();
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Case Status Search</h2>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Select
              label="Select State"
              value={selected.selectedState}
              onChange={(e) => setters.setSelectedState(e.target.value)}
              options={data.states.map(s => ({ value: s.id, label: s.name }))}
              placeholder="-- Select State --"
              disabled={loading.isLoadingStates || isSearching}
              isLoading={loading.isLoadingStates}
            />
            <Select
              label="Select District"
              value={selected.selectedDistrict}
              onChange={(e) => setters.setSelectedDistrict(e.target.value)}
              options={data.districts.map(d => ({ value: d.id, label: d.name }))}
              placeholder="-- Select District --"
              disabled={!selected.selectedState || loading.isLoadingDistricts || isSearching}
              isLoading={loading.isLoadingDistricts}
            />
            <Select
              label="Select Court Complex"
              value={selected.selectedCourtComplex}
              onChange={(e) => setters.setSelectedCourtComplex(e.target.value)}
              options={data.courtComplexes.map(c => ({ value: c.id, label: c.name }))}
              placeholder="-- Select Court Complex --"
              disabled={!selected.selectedDistrict || loading.isLoadingComplexes || isSearching}
              isLoading={loading.isLoadingComplexes}
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={!selected.selectedCourtComplex || isSearching}>
              {isSearching && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Search Cases
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

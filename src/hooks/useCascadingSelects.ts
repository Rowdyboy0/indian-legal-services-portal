import { useState, useEffect } from 'react';
import { State, District, CourtComplex, Court } from '../types';
import * as apiService from '../services/apiService';

export const useCascadingSelects = () => {
  // Data lists
  const [states, setStates] = useState<State[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [courtComplexes, setCourtComplexes] = useState<CourtComplex[]>([]);
  const [courts, setCourts] = useState<Court[]>([]);

  // Selected values
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedCourtComplex, setSelectedCourtComplex] = useState('');
  const [selectedCourt, setSelectedCourt] = useState('');

  // Loading states
  const [isLoadingStates, setIsLoadingStates] = useState(true);
  const [isLoadingDistricts, setIsLoadingDistricts] = useState(false);
  const [isLoadingComplexes, setIsLoadingComplexes] = useState(false);
  const [isLoadingCourts, setIsLoadingCourts] = useState(false);

  // Fetch initial states
  useEffect(() => {
    const fetchStates = async () => {
      setIsLoadingStates(true);
      const data = await apiService.getStates();
      setStates(data);
      setIsLoadingStates(false);
    };
    fetchStates();
  }, []);

  // Fetch districts when state changes
  useEffect(() => {
    setDistricts([]);
    setSelectedDistrict('');
    if (selectedState) {
      const fetchDistricts = async () => {
        setIsLoadingDistricts(true);
        const data = await apiService.getDistricts(selectedState);
        setDistricts(data);
        setIsLoadingDistricts(false);
      };
      fetchDistricts();
    }
  }, [selectedState]);

  // Fetch complexes when district changes
  useEffect(() => {
    setCourtComplexes([]);
    setSelectedCourtComplex('');
    if (selectedDistrict) {
      const fetchComplexes = async () => {
        setIsLoadingComplexes(true);
        const data = await apiService.getCourtComplexes(selectedDistrict);
        setCourtComplexes(data);
        setIsLoadingComplexes(false);
      };
      fetchComplexes();
    }
  }, [selectedDistrict]);

  // Fetch courts when complex changes
  useEffect(() => {
    setCourts([]);
    setSelectedCourt('');
    if (selectedCourtComplex) {
      const fetchCourts = async () => {
        setIsLoadingCourts(true);
        const data = await apiService.getCourts(selectedCourtComplex);
        setCourts(data);
        setIsLoadingCourts(false);
      };
      fetchCourts();
    }
  }, [selectedCourtComplex]);

  const reset = () => {
    setSelectedState('');
    // Dependent selections will reset automatically via useEffects
  };

  return {
    data: { states, districts, courtComplexes, courts },
    selected: { selectedState, selectedDistrict, selectedCourtComplex, selectedCourt },
    setters: { setSelectedState, setSelectedDistrict, setSelectedCourtComplex, setSelectedCourt },
    loading: { isLoadingStates, isLoadingDistricts, isLoadingComplexes, isLoadingCourts },
    actions: { reset },
  };
};

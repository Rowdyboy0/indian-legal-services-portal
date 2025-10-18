import axios from 'axios';
import { State, District, CourtComplex, Court, Case, NewsArticle } from '../types';
import * as mockData from '../lib/mockData';

// --- MASTER CONFIGURATION ---
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// MASTER SWITCH: Controls whether the app attempts to use the live API.
// Set this to `true` after you have fixed your backend API configuration.
const IS_API_LIVE = true;

// --- Internal API Client ---
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => {
    const contentType = response.headers['content-type'];
    if (contentType && contentType.includes('text/html')) {
      return Promise.reject(new Error('API Error: Expected JSON but received HTML.'));
    }
    return response;
  },
  (error) => Promise.reject(error)
);

// --- Resilient Fetch Utility ---
// This function attempts a live API call and silently falls back to mock data on any failure.
async function fetchData<T>(liveFetch: () => Promise<T>, mockFetch: () => T | Promise<T>): Promise<T> {
  if (!IS_API_LIVE) {
    return await mockFetch();
  }
  try {
    return await liveFetch();
  } catch (error) {
    console.warn(`Live API call failed. Falling back to mock data. Error:`, error);
    return await mockFetch();
  }
}

// --- Data Fetching Services ---

export const getStates = (): Promise<State[]> => {
  const liveFetch = async () => (await apiClient.get<State[]>('/states')).data;
  return fetchData(liveFetch, mockData.getMockStates);
};

export const getDistricts = (stateId: string): Promise<District[]> => {
  const liveFetch = async () => (await apiClient.get<District[]>(`/districts/${stateId}`)).data;
  return fetchData(liveFetch, () => mockData.getMockDistricts(stateId));
};

export const getCourtComplexes = (districtId: string): Promise<CourtComplex[]> => {
  const liveFetch = async () => (await apiClient.get<CourtComplex[]>(`/complexes/${districtId}`)).data;
  return fetchData(liveFetch, () => mockData.getMockCourtComplexes(districtId));
};

export const getCourts = (courtComplexId: string): Promise<Court[]> => {
  const liveFetch = async () => (await apiClient.get<Court[]>(`/courts/${courtComplexId}`)).data;
  return fetchData(liveFetch, () => mockData.getMockCourts(courtComplexId));
};

export const getCases = (courtComplexId: string): Promise<Case[]> => {
  const liveFetch = async () => (await apiClient.get<Case[]>(`/cases/${courtComplexId}`)).data;
  return fetchData(liveFetch, () => mockData.getMockCases(courtComplexId));
};

export const getNewsArticles = (): Promise<NewsArticle[]> => {
  const liveFetch = async () => (await apiClient.get<NewsArticle[]>('/news')).data;
  return fetchData(liveFetch, mockData.getMockNews);
};


// --- Download Functions ---

const triggerDownload = (blob: Blob, filename: string) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const downloadCauseList = async (courtId: string, date: string): Promise<void> => {
  const liveDownload = async () => {
    const filename = `causelist_${courtId}_${date}.pdf`;
    const response = await apiClient.get(`/download/cause-list/single?courtId=${courtId}&date=${date}`, {
      responseType: 'blob',
    });
    triggerDownload(response.data, filename);
  };

  const mockDownload = () => {
    triggerDownload(mockData.getMockPdfBlob(), `MOCK_causelist_${courtId}_${date}.pdf`);
  };

  await fetchData(liveDownload, mockDownload);
};

export const downloadAllCauseListsForComplex = async (complexId: string, date: string): Promise<void> => {
  const liveDownload = async () => {
    const filename = `causelists_bundle_${complexId}_${date}.zip`;
    const response = await apiClient.get(`/download/cause-list/bundle?complexId=${complexId}&date=${date}`, {
      responseType: 'blob',
    });
    triggerDownload(response.data, filename);
  };
  
  const mockDownload = () => {
    triggerDownload(mockData.getMockZipBlob(), `MOCK_causelists_bundle_${complexId}_${date}.zip`);
  };

  await fetchData(liveDownload, mockDownload);
};

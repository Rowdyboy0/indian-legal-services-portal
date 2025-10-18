import { State, District, CourtComplex, Court, Case, NewsArticle } from '../types';

// Comprehensive list of all Indian States and Union Territories
export const getMockStates = (): State[] => [
  { id: 'AN', name: 'Andaman and Nicobar Islands' },
  { id: 'AP', name: 'Andhra Pradesh' },
  { id: 'AR', name: 'Arunachal Pradesh' },
  { id: 'AS', name: 'Assam' },
  { id: 'BR', name: 'Bihar' },
  { id: 'CH', name: 'Chandigarh' },
  { id: 'CT', name: 'Chhattisgarh' },
  { id: 'DN', name: 'Dadra and Nagar Haveli and Daman and Diu' },
  { id: 'DL', name: 'Delhi' },
  { id: 'GA', name: 'Goa' },
  { id: 'GJ', name: 'Gujarat' },
  { id: 'HR', name: 'Haryana' },
  { id: 'HP', name: 'Himachal Pradesh' },
  { id: 'JK', name: 'Jammu and Kashmir' },
  { id: 'JH', name: 'Jharkhand' },
  { id: 'KA', name: 'Karnataka' },
  { id: 'KL', name: 'Kerala' },
  { id: 'LA', name: 'Ladakh' },
  { id: 'LD', name: 'Lakshadweep' },
  { id: 'MP', name: 'Madhya Pradesh' },
  { id: 'MH', name: 'Maharashtra' },
  { id: 'MN', name: 'Manipur' },
  { id: 'ML', name: 'Meghalaya' },
  { id: 'MZ', name: 'Mizoram' },
  { id: 'NL', name: 'Nagaland' },
  { id: 'OR', name: 'Odisha' },
  { id: 'PY', name: 'Puducherry' },
  { id: 'PB', name: 'Punjab' },
  { id: 'RJ', name: 'Rajasthan' },
  { id: 'SK', name: 'Sikkim' },
  { id: 'TN', name: 'Tamil Nadu' },
  { id: 'TG', name: 'Telangana' },
  { id: 'TR', name: 'Tripura' },
  { id: 'UP', name: 'Uttar Pradesh' },
  { id: 'UT', name: 'Uttarakhand' },
  { id: 'WB', name: 'West Bengal' },
];

// Expanded list of districts for select states
const allDistricts: District[] = [
  // Maharashtra
  { id: 'MH-Mumbai', name: 'Mumbai', stateId: 'MH' },
  { id: 'MH-Pune', name: 'Pune', stateId: 'MH' },
  { id: 'MH-Nagpur', name: 'Nagpur', stateId: 'MH' },
  { id: 'MH-Thane', name: 'Thane', stateId: 'MH' },
  { id: 'MH-Nashik', name: 'Nashik', stateId: 'MH' },
  // Delhi
  { id: 'DL-NewDelhi', name: 'New Delhi', stateId: 'DL' },
  { id: 'DL-CentralDelhi', name: 'Central Delhi', stateId: 'DL' },
  { id: 'DL-SouthDelhi', name: 'South Delhi', stateId: 'DL' },
  { id: 'DL-NorthDelhi', name: 'North Delhi', stateId: 'DL' },
  // Karnataka
  { id: 'KA-BengaluruUrban', name: 'Bengaluru Urban', stateId: 'KA' },
  { id: 'KA-Mysuru', name: 'Mysuru', stateId: 'KA' },
  { id: 'KA-Mangaluru', name: 'Dakshina Kannada (Mangaluru)', stateId: 'KA' },
  { id: 'KA-Belagavi', name: 'Belagavi', stateId: 'KA' },
  // Uttar Pradesh
  { id: 'UP-Lucknow', name: 'Lucknow', stateId: 'UP' },
  { id: 'UP-KanpurNagar', name: 'Kanpur Nagar', stateId: 'UP' },
  { id: 'UP-Varanasi', name: 'Varanasi', stateId: 'UP' },
  { id: 'UP-Agra', name: 'Agra', stateId: 'UP' },
  { id: 'UP-GautamBuddhaNagar', name: 'Gautam Buddha Nagar (Noida)', stateId: 'UP' },
  // Tamil Nadu
  { id: 'TN-Chennai', name: 'Chennai', stateId: 'TN' },
  { id: 'TN-Coimbatore', name: 'Coimbatore', stateId: 'TN' },
  { id: 'TN-Madurai', name: 'Madurai', stateId: 'TN' },
];

export const getMockDistricts = (stateId: string): District[] => {
  return allDistricts.filter(d => d.stateId === stateId);
};

// Expanded list of court complexes
const allCourtComplexes: CourtComplex[] = [
    // Mumbai
    { id: 'MH-Mumbai-1', name: 'Mumbai City Civil and Sessions Court', districtId: 'MH-Mumbai' },
    { id: 'MH-Mumbai-2', name: 'Metropolitan Magistrate Court, Esplanade', districtId: 'MH-Mumbai' },
    // Pune
    { id: 'MH-Pune-1', name: 'District and Sessions Court, Shivajinagar', districtId: 'MH-Pune' },
    { id: 'MH-Pune-2', name: 'Family Court, Pune', districtId: 'MH-Pune' },
    // Delhi
    { id: 'DL-NewDelhi-1', name: 'Patiala House Courts Complex', districtId: 'DL-NewDelhi' },
    { id: 'DL-CentralDelhi-1', name: 'Tis Hazari Courts Complex', districtId: 'DL-CentralDelhi' },
    { id: 'DL-SouthDelhi-1', name: 'Saket Courts Complex', districtId: 'DL-SouthDelhi' },
    // Bengaluru
    { id: 'KA-BengaluruUrban-1', name: 'City Civil Court Complex, Bengaluru', districtId: 'KA-BengaluruUrban' },
    { id: 'KA-BengaluruUrban-2', name: 'Magistrate Court, Mayo Hall', districtId: 'KA-BengaluruUrban' },
    // Lucknow
    { id: 'UP-Lucknow-1', name: 'Lucknow District Court', districtId: 'UP-Lucknow' },
    // Chennai
    { id: 'TN-Chennai-1', name: 'Madras High Court (Principal Seat)', districtId: 'TN-Chennai' },
    { id: 'TN-Chennai-2', name: 'City Civil Court, Chennai', districtId: 'TN-Chennai' },
];

export const getMockCourtComplexes = (districtId: string): CourtComplex[] => {
  return allCourtComplexes.filter(c => c.districtId === districtId);
};

export const getMockCourts = (complexId: string): Court[] => {
  if (complexId) {
    return [
      { id: `${complexId}-1`, name: 'Principal District Judge Court', courtComplexId: complexId },
      { id: `${complexId}-2`, name: 'Senior Civil Judge Court', courtComplexId: complexId },
      { id: `${complexId}-3`, name: 'Chief Judicial Magistrate Court', courtComplexId: complexId },
      { id: `${complexId}-4`, name: 'Additional Sessions Court - I', courtComplexId: complexId },
    ];
  }
  return [];
};

export const getMockCases = (complexId: string): Case[] => {
  if (complexId) {
    return [
      { id: '1', caseType: 'Civil Suit', filingNumber: 'CS/123/2024', filingDate: '2024-01-15', registrationNumber: 'CNR12345', registrationDate: '2024-01-20', cnrNumber: 'MHPU010012342024' },
      { id: '2', caseType: 'Criminal', filingNumber: 'CR/456/2024', filingDate: '2024-02-10', registrationNumber: 'CNR67890', registrationDate: '2024-02-15', cnrNumber: 'MHPU010056782024' },
      { id: '3', caseType: 'Writ Petition', filingNumber: 'WP/789/2024', filingDate: '2024-03-05', registrationNumber: 'CNR91011', registrationDate: '2024-03-10', cnrNumber: 'DLND010091012024' },
    ];
  }
  return [];
};

export const getMockNews = (): NewsArticle[] => [
  { id: 'n1', title: 'Supreme Court issues new guidelines on virtual hearings', summary: 'The SC has standardized the procedure for conducting virtual court sessions across the country to improve accessibility.', source: 'The Legal Times', publishedAt: new Date(Date.now() - 3600 * 1000).toISOString(), url: '#' },
  { id: 'n2', title: 'New E-filing portal launched for High Courts', summary: 'The new portal aims to streamline the process of filing new cases and documents electronically.', source: 'Justice News Network', publishedAt: new Date(Date.now() - 7200 * 1000 * 5).toISOString(), url: '#' },
  { id: 'n3', title: 'Lok Adalat settles record number of cases in a single day', summary: 'Over a million cases were resolved across the country during the National Lok Adalat held last Saturday.', source: 'India Legal Watch', publishedAt: new Date(Date.now() - 86400 * 1000 * 2).toISOString(), url: '#' },
];

export const getMockPdfBlob = (): Blob => {
  const content = 'This is a mock PDF file for a single cause list.';
  return new Blob([content], { type: 'application/pdf' });
}

export const getMockZipBlob = (): Blob => {
  const content = 'This is a mock ZIP file containing multiple cause lists.';
  return new Blob([content], { type: 'application/zip' });
}

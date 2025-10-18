export interface State {
  id: string;
  name: string;
}

export interface District {
  id: string;
  name: string;
  stateId: string;
}

export interface CourtComplex {
  id: string;
  name: string;
  districtId: string;
}

export interface Court {
  id: string;
  name: string;
  courtComplexId: string;
}

export interface Case {
    id: string;
    caseType: string;
    filingNumber: string;
    filingDate: string;
    registrationNumber: string;
    registrationDate: string;
    cnrNumber: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  url: string;
}

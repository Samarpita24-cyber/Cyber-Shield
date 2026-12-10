export type PageId =
  | 'dashboard'
  | 'classifier'
  | 'complaint'
  | 'emergency'
  | 'lawyers'
  | 'profile';

export type AuthView = 'login' | 'signup';

export const CRIME_CATEGORIES = [
  'Financial Fraud',
  'Phishing',
  'Identity Theft',
  'Social Media Harassment',
  'Cyberstalking',
  'Hacking',
  'Malware',
  'Online Shopping Fraud',
  'Job Scams',
  'Other Cybercrime',
] as const;

export type CrimeCategory = (typeof CRIME_CATEGORIES)[number];

export interface ClassificationResult {
  category: CrimeCategory;
  explanation: string;
  demoConfidence: number;
  matchedKeywords: string[];
  safetyGuidance: string[];
}

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface UploadedEvidence {
  fileName: string;
  fileType: string;
  fileSize: number;
  previewDataUrl?: string;
}

export interface ComplaintRecord {
  referenceId: string;
  description: string;
  category: CrimeCategory;
  isAnonymous: boolean;
  reporterDisplayName: string;
  reporterEmail: string | null;
  evidenceFileName: string | null;
  evidencePreviewUrl: string | null;
  createdAt: string;
}

export interface ClassifierTransferData {
  description: string;
  category: CrimeCategory;
}

export const LAWYER_SPECIALISATIONS = [
  'Cybercrime',
  'Online Financial Fraud',
  'Data Privacy',
  'Digital Evidence',
  'IT and Cyber Law',
] as const;

export type LawyerSpecialisation = (typeof LAWYER_SPECIALISATIONS)[number];

export interface LawyerProfile {
  id: string;
  name: string;
  initials: string;
  specialisation: LawyerSpecialisation;
  yearsOfExperience: number;
  description: string;
  barRegion: string;
  avatarTone: string;
}

import type { LawyerProfile } from '../types';

/**
 * Fictional sample lawyer profiles for demonstration purposes only.
 * Phase 2 migration point: Replace with verified legal directory records from backend.
 */
export const SAMPLE_LAWYERS: LawyerProfile[] = [
  {
    id: 'lawyer-1',
    name: 'Adv. Meera Deshmukh',
    initials: 'MD',
    specialisation: 'Cybercrime',
    yearsOfExperience: 11,
    description:
      'Advises individuals and families on cybercrime reporting procedures, account takeover incidents, and statutory remedies under national cyber laws.',
    barRegion: 'Sample Profile · Criminal & Cyber Practice',
    avatarTone: '#2B1B1D',
  },
  {
    id: 'lawyer-2',
    name: 'Adv. Rohan Kulkarni',
    initials: 'RK',
    specialisation: 'Online Financial Fraud',
    yearsOfExperience: 9,
    description:
      'Focuses on unauthorised banking transfers, payment gateway disputes, card chargeback documentation, and investment scam recovery guidance.',
    barRegion: 'Sample Profile · Financial Disputes',
    avatarTone: '#242024',
  },
  {
    id: 'lawyer-3',
    name: 'Adv. Ananya Krishnan',
    initials: 'AK',
    specialisation: 'Data Privacy',
    yearsOfExperience: 8,
    description:
      'Guides victims of identity misuse, credential leaks, and unauthorised data disclosure on regulatory notices and privacy rights enforcement.',
    barRegion: 'Sample Profile · Privacy & Compliance',
    avatarTone: '#1F2326',
  },
  {
    id: 'lawyer-4',
    name: 'Adv. Vikramaditya Nair',
    initials: 'VN',
    specialisation: 'Digital Evidence',
    yearsOfExperience: 14,
    description:
      'Specialises in electronic evidence preservation, chain-of-custody certificates, email header authentication, and courtroom admissibility standards.',
    barRegion: 'Sample Profile · Forensic Litigation',
    avatarTone: '#26211E',
  },
  {
    id: 'lawyer-5',
    name: 'Adv. Priya Subramanian',
    initials: 'PS',
    specialisation: 'IT and Cyber Law',
    yearsOfExperience: 12,
    description:
      'Handles intermediary liability notices, online defamation takedowns, social media harassment petitions, and IT Act advisory matters.',
    barRegion: 'Sample Profile · Technology Law',
    avatarTone: '#281D22',
  },
  {
    id: 'lawyer-6',
    name: 'Adv. Siddharth Verma',
    initials: 'SV',
    specialisation: 'Cybercrime',
    yearsOfExperience: 7,
    description:
      'Supports students and professionals dealing with cyberstalking, job recruitment scams, and cross-border online extortion complaints.',
    barRegion: 'Sample Profile · Cyber Defence',
    avatarTone: '#212224',
  },
];

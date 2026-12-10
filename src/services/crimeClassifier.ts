import type { ClassificationResult, CrimeCategory } from '../types';

interface CategoryRule {
  category: CrimeCategory;
  keywords: Array<{ term: string; weight: number }>;
  explanation: string;
  safetyGuidance: string[];
}

const CATEGORY_RULES: CategoryRule[] = [
  {
    category: 'Financial Fraud',
    keywords: [
      { term: 'bank account', weight: 3 },
      { term: 'unauthorized transaction', weight: 4 },
      { term: 'credit card', weight: 3 },
      { term: 'debit card', weight: 3 },
      { term: 'upi', weight: 3 },
      { term: 'wire transfer', weight: 3 },
      { term: 'investment scam', weight: 4 },
      { term: 'crypto', weight: 2 },
      { term: 'loan scam', weight: 4 },
      { term: 'money deducted', weight: 4 },
      { term: 'transferred money', weight: 3 },
      { term: 'otp', weight: 2 },
      { term: 'cvv', weight: 3 },
      { term: 'fraudulent payment', weight: 4 },
      { term: 'bank', weight: 2 },
      { term: 'payment', weight: 1 },
      { term: 'transaction', weight: 2 },
      { term: 'refund scam', weight: 3 },
      { term: 'scammed', weight: 2 },
    ],
    explanation:
      'Your description points to unauthorised financial transactions, payment manipulation, or monetary deception involving banking or digital payment channels.',
    safetyGuidance: [
      'Contact your bank or payment provider immediately to freeze affected cards or accounts.',
      'Save transaction reference numbers, bank statements, SMS alerts, and beneficiary details.',
      'Do not share any OTP, PIN, CVV, or remote-access codes with callers claiming to offer refunds.',
      'Report the incident promptly to your national cybercrime financial helpline to attempt a fund hold.',
    ],
  },
  {
    category: 'Phishing',
    keywords: [
      { term: 'phishing', weight: 5 },
      { term: 'suspicious link', weight: 4 },
      { term: 'fake email', weight: 4 },
      { term: 'fake website', weight: 4 },
      { term: 'clicked a link', weight: 4 },
      { term: 'verify your account', weight: 3 },
      { term: 'login page', weight: 3 },
      { term: 'sms link', weight: 3 },
      { term: 'smishing', weight: 4 },
      { term: 'spoofed', weight: 3 },
      { term: 'impersonating', weight: 2 },
      { term: 'email link', weight: 3 },
      { term: 'reset password link', weight: 3 },
      { term: 'fake portal', weight: 4 },
      { term: 'link', weight: 1 },
    ],
    explanation:
      'Indicators suggest a deceptive link, spoofed message, or fraudulent sign-in page designed to trick you into disclosing sensitive credentials or personal data.',
    safetyGuidance: [
      'Change passwords immediately for any account whose credentials may have been entered.',
      'Enable two-factor authentication (2FA) using an authenticator app rather than SMS where possible.',
      'Preserve the original email headers, sender address, or SMS text without clicking the link again.',
      'Check your account login history and revoke any unrecognised active sessions.',
    ],
  },
  {
    category: 'Identity Theft',
    keywords: [
      { term: 'identity theft', weight: 5 },
      { term: 'stolen identity', weight: 5 },
      { term: 'ssn', weight: 4 },
      { term: 'aadhaar', weight: 4 },
      { term: 'pan card', weight: 4 },
      { term: 'passport', weight: 3 },
      { term: 'driver license', weight: 3 },
      { term: 'driving license', weight: 3 },
      { term: 'opened account in my name', weight: 5 },
      { term: 'in my name', weight: 3 },
      { term: 'impersonated me', weight: 4 },
      { term: 'fake profile using my photo', weight: 4 },
      { term: 'personal documents', weight: 3 },
      { term: 'sim swap', weight: 4 },
      { term: 'loan in my name', weight: 5 },
      { term: 'kyc', weight: 2 },
    ],
    explanation:
      'The incident involves unauthorised collection or misuse of your personal identification documents, credentials, or likeness to act in your name.',
    safetyGuidance: [
      'Place a fraud alert or credit freeze with relevant credit bureaus to prevent new accounts in your name.',
      'Document every instance where your identity or documents were misused, including dates and institutions.',
      'Contact your mobile carrier if you suspect unauthorised SIM swap activity.',
      'Notify affected institutions in writing so fraudulent accounts or loans are formally disputed.',
    ],
  },
  {
    category: 'Social Media Harassment',
    keywords: [
      { term: 'harassment', weight: 4 },
      { term: 'cyberbullying', weight: 5 },
      { term: 'abusive messages', weight: 4 },
      { term: 'abusive comments', weight: 4 },
      { term: 'instagram', weight: 2 },
      { term: 'facebook', weight: 2 },
      { term: 'whatsapp', weight: 2 },
      { term: 'snapchat', weight: 2 },
      { term: 'twitter', weight: 2 },
      { term: 'tiktok', weight: 2 },
      { term: 'defamation', weight: 3 },
      { term: 'morphed', weight: 4 },
      { term: 'blackmail', weight: 3 },
      { term: 'extortion', weight: 3 },
      { term: 'threatening messages', weight: 4 },
      { term: 'fake account', weight: 3 },
      { term: 'trolling', weight: 3 },
      { term: 'bully', weight: 3 },
    ],
    explanation:
      'The report describes targeted abuse, threats, defamation, or non-consensual content directed at you through social media or messaging platforms.',
    safetyGuidance: [
      'Capture full screenshots showing usernames, profile URLs, timestamps, and message content before blocking.',
      'Use the platform’s built-in report and block features to preserve server-side records.',
      'Tighten privacy settings on all social accounts and limit who can message or tag you.',
      'Avoid engaging or negotiating with the harasser, especially if extortion is attempted.',
    ],
  },
  {
    category: 'Cyberstalking',
    keywords: [
      { term: 'stalking', weight: 5 },
      { term: 'cyberstalking', weight: 5 },
      { term: 'tracking my location', weight: 5 },
      { term: 'gps tracker', weight: 4 },
      { term: 'monitoring my phone', weight: 4 },
      { term: 'spyware on phone', weight: 4 },
      { term: 'following me online', weight: 4 },
      { term: 'repeatedly contacting', weight: 4 },
      { term: 'multiple accounts', weight: 3 },
      { term: 'knows where i am', weight: 4 },
      { term: 'obsessive', weight: 3 },
      { term: 'watching me', weight: 3 },
      { term: 'location sharing', weight: 3 },
      { term: 'stalker', weight: 5 },
    ],
    explanation:
      'Your narrative indicates persistent online monitoring, unwanted repeated contact, or unauthorised tracking of your location or daily digital activity.',
    safetyGuidance: [
      'Audit location-sharing permissions on your phone, cloud accounts, and installed applications.',
      'Review connected devices on your Google, Apple, and social media accounts and remove unknown sessions.',
      'Keep a dated log of every contact attempt, profile handle, and platform used.',
      'If you believe your physical safety is at risk, contact local emergency authorities immediately.',
    ],
  },
  {
    category: 'Hacking',
    keywords: [
      { term: 'hacked', weight: 5 },
      { term: 'hacking', weight: 5 },
      { term: 'unauthorized access', weight: 5 },
      { term: 'account takeover', weight: 5 },
      { term: 'password changed', weight: 4 },
      { term: 'locked out of my account', weight: 4 },
      { term: 'compromised account', weight: 4 },
      { term: 'server breach', weight: 5 },
      { term: 'data breach', weight: 4 },
      { term: 'unknown login', weight: 4 },
      { term: 'someone logged into', weight: 4 },
      { term: 'hijacked', weight: 4 },
      { term: 'brute force', weight: 4 },
      { term: 'email hacked', weight: 5 },
    ],
    explanation:
      'The details point to unauthorised intrusion into an online account, system, or network, including credential takeover or illicit access.',
    safetyGuidance: [
      'Use official account recovery channels to regain control and immediately rotate passwords.',
      'Change the password on any other service where the same or a similar password was reused.',
      'Check email forwarding rules, recovery phone numbers, and third-party app permissions for tampering.',
      'Export login alerts, IP logs, and security notification emails as supporting evidence.',
    ],
  },
  {
    category: 'Malware',
    keywords: [
      { term: 'malware', weight: 5 },
      { term: 'ransomware', weight: 5 },
      { term: 'virus', weight: 4 },
      { term: 'trojan', weight: 5 },
      { term: 'spyware', weight: 4 },
      { term: 'keylogger', weight: 5 },
      { term: 'apk', weight: 3 },
      { term: 'encrypted my files', weight: 5 },
      { term: 'ransom', weight: 4 },
      { term: 'downloaded a file', weight: 3 },
      { term: 'malicious app', weight: 5 },
      { term: 'pop-ups', weight: 2 },
      { term: 'infected', weight: 4 },
      { term: 'anydesk', weight: 3 },
      { term: 'teamviewer', weight: 3 },
    ],
    explanation:
      'The incident describes malicious software, an infected attachment or app, ransomware encryption, or unauthorised remote-control tools on a device.',
    safetyGuidance: [
      'Disconnect the affected device from Wi-Fi and mobile networks to limit further spread or data exfiltration.',
      'Do not pay ransomware demands, as payment does not guarantee file recovery.',
      'Run a full scan with reputable anti-malware software or seek qualified forensic assistance before wiping the device.',
      'From a clean, separate device, change passwords for banking and primary email accounts.',
    ],
  },
  {
    category: 'Online Shopping Fraud',
    keywords: [
      { term: 'online shopping', weight: 5 },
      { term: 'fake store', weight: 5 },
      { term: 'never delivered', weight: 4 },
      { term: 'not delivered', weight: 4 },
      { term: 'counterfeit', weight: 4 },
      { term: 'fake product', weight: 4 },
      { term: 'e-commerce', weight: 3 },
      { term: 'seller blocked me', weight: 5 },
      { term: 'ordered online', weight: 4 },
      { term: 'marketplace', weight: 3 },
      { term: 'paid for item', weight: 4 },
      { term: 'delivery scam', weight: 4 },
      { term: 'fake website order', weight: 4 },
      { term: 'wrong item', weight: 3 },
      { term: 'order', weight: 1 },
    ],
    explanation:
      'Your report points to a fraudulent online store, deceptive marketplace seller, non-delivery of paid goods, or counterfeit merchandise.',
    safetyGuidance: [
      'Collect the order confirmation, seller profile URL, website domain, payment receipt, and chat logs.',
      'Initiate a chargeback or transaction dispute through your card issuer or payment platform.',
      'Report the fraudulent storefront or seller listing to the marketplace and consumer protection portal.',
      'Monitor your card statement for recurring or unauthorised secondary charges.',
    ],
  },
  {
    category: 'Job Scams',
    keywords: [
      { term: 'job scam', weight: 5 },
      { term: 'fake job', weight: 5 },
      { term: 'work from home', weight: 4 },
      { term: 'part-time job', weight: 4 },
      { term: 'part time job', weight: 4 },
      { term: 'recruiter', weight: 3 },
      { term: 'registration fee', weight: 4 },
      { term: 'interview fee', weight: 4 },
      { term: 'offer letter', weight: 4 },
      { term: 'task scam', weight: 5 },
      { term: 'prepaid task', weight: 5 },
      { term: 'telegram job', weight: 5 },
      { term: 'salary', weight: 2 },
      { term: 'employment', weight: 2 },
      { term: 'internship scam', weight: 4 },
    ],
    explanation:
      'Indicators point to a fraudulent employment offer, advance-fee recruitment scheme, or deceptive prepaid task job opportunity.',
    safetyGuidance: [
      'Stop sending any further registration, training, equipment, or task deposits immediately.',
      'Verify any company recruitment claim directly through the organisation’s official careers website.',
      'Preserve job postings, offer letters, recruiter phone numbers, Telegram/WhatsApp chats, and receipts.',
      'If you shared identity documents or bank details, alert your bank and monitor for identity misuse.',
    ],
  },
];

const FALLBACK_RESULT: ClassificationResult = {
  category: 'Other Cybercrime',
  explanation:
    'The description did not strongly match a single specific keyword group in this offline demonstration ruleset. It has been placed under Other Cybercrime so you can still review guidance and file a report.',
  demoConfidence: 46,
  matchedKeywords: [],
  safetyGuidance: [
    'Preserve all digital evidence including screenshots, URLs, message logs, email headers, and receipts.',
    'Secure affected accounts by updating passwords and enabling two-factor authentication.',
    'Record a clear chronological timeline of events, dates, and involved handles or phone numbers.',
    'Consult a qualified cyber law specialist or local cybercrime unit for incident-specific next steps.',
  ],
};

export interface SampleIncident {
  label: string;
  text: string;
}

export const SAMPLE_INCIDENTS: SampleIncident[] = [
  {
    label: 'Phishing SMS Link',
    text: 'I received a fake email and SMS link saying my bank account would be suspended unless I clicked a link to verify your account on their login page. After entering my password, I noticed suspicious login alerts.',
  },
  {
    label: 'Online Shopping Fraud',
    text: 'I ordered online from an Instagram store and paid for item via UPI. After payment, the item was never delivered and the seller blocked me on WhatsApp.',
  },
  {
    label: 'Prepaid Task Job Scam',
    text: 'A recruiter contacted me about a work from home part-time job on Telegram. They sent a fake offer letter and asked for a registration fee and prepaid task deposits before blocking my account.',
  },
  {
    label: 'Account Hacking',
    text: 'Someone logged into my primary email account without permission, my password changed overnight, and I am locked out of my account after an unknown login from another city.',
  },
];

/**
 * Offline, local keyword-based demonstration classifier.
 * Does NOT call Gemini or any external AI API.
 * Phase 2 migration point: Replace with server-side Gemini API classification endpoint.
 */
export function classifyIncidentOffline(description: string): ClassificationResult {
  const normalized = description.toLowerCase().trim();
  if (!normalized) {
    return FALLBACK_RESULT;
  }

  let bestRule: CategoryRule | null = null;
  let bestScore = 0;
  let bestMatches: string[] = [];

  for (const rule of CATEGORY_RULES) {
    let score = 0;
    const matches: string[] = [];

    for (const { term, weight } of rule.keywords) {
      if (normalized.includes(term)) {
        score += weight;
        matches.push(term);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
      bestMatches = matches;
    }
  }

  if (!bestRule || bestScore < 2) {
    return FALLBACK_RESULT;
  }

  // Deterministic demonstration confidence percentage based on keyword weight score (54% - 92%)
  const demoConfidence = Math.min(92, Math.max(54, 48 + bestScore * 5));

  return {
    category: bestRule.category,
    explanation: bestRule.explanation,
    demoConfidence,
    matchedKeywords: bestMatches.slice(0, 5),
    safetyGuidance: bestRule.safetyGuidance,
  };
}

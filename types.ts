
export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark',
  HIGH_CONTRAST = 'high-contrast'
}

export enum Step {
  WELCOME = 'welcome',
  PROFILE = 'profile',
  AUTH = 'auth',
  BALLOT = 'ballot',
  REVIEW = 'review',
  SUCCESS = 'success',
  RULES = 'rules',
  ABOUT = 'about',
  LOCATIONS = 'locations',
  PARTIES = 'parties',
  FEEDBACK = 'feedback',
  SHARE = 'share'
}

export interface Candidate {
  id: string;
  name: string;
  party: string;
  description: string;
  imageUrl: string;
  fullInfo?: string; // Detailed party info
}

export interface AccessibilitySettings {
  fontSize: number; // 1 to 4 (representing 100% to 400%)
  theme: ThemeMode;
  audioGuide: boolean;
  simplifiedLanguage: boolean;
  largeTargets: boolean;
  language: string;
}

export interface VoterProfile {
  id: string;
  name: string;
  isVerified: boolean;
}

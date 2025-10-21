export type IconType = 'paw' | 'leaf' | 'star' | 'heart' | 'sun' | 'moon';

export interface Theme {
  id: string;
  name: string;
  colors: {
    background: string;
    text: string;
    heading:string;
    accent: string;
    border: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  icon: IconType;
}

export interface Prompts {
  morning: string;
  midday: string;
  evening: string;
}

export interface AudienceProfile {
  id: string;
  name: string;
  prompts: Prompts;
}

export interface PrintSettings {
  includeCover: boolean;
  includeDaily: boolean;
  includeWeekly: boolean;
}

export interface CustomizationState {
  title: string;
  subtitle: string;
  theme: Theme;
  audience: AudienceProfile;
  prompts: Prompts;
  familyMembers: string[];
  inspirationalQuote: string;
  pageSize: 'letter' | 'a4';
  startDate: string;
  endDate: string;
}
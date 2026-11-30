export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  location: string;
  shortNote: string;
  fullStory: string;
  imageUrl: string;
  featured?: boolean;
}

export interface LoveNoteItem {
  id: string;
  category: 'open-when' | 'reasons';
  prompt: string;
  message: string;
}

export interface AppConfig {
  siteTitle: string;
  girlfriendName: string;
  yourName: string;
  secretPassword: string;
  passwordHint: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  heroKicker: string;
  heroHeadline: string;
  heroLead: string;
  heroImageUrl: string;
  startDate: string;
  counterCaption: string;
  music: {
    title: string;
    artist: string;
    dedication: string;
    url: string;
  };
  letter: {
    kicker: string;
    title: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
  };
  memories: MemoryItem[];
  notes: LoveNoteItem[];
  footerNote: string;
}

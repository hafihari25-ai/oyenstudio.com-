
import type { Theme, AudienceProfile } from './types';

export const THEMES: Theme[] = [
  {
    id: 'paws',
    name: 'Paws for Gratitude',
    colors: {
      background: 'bg-[#FBF6EE]',
      text: 'text-stone-700',
      heading: 'text-stone-800',
      accent: 'text-[#D98C5F]',
      border: 'border-[#D98C5F]',
    },
    fonts: {
      heading: 'font-cormorant',
      body: 'font-poppins',
    },
    icon: 'paw',
  },
  {
    id: 'nature',
    name: "Nature's Calm",
    colors: {
      background: 'bg-[#F0F4F0]',
      text: 'text-green-900',
      heading: 'text-green-950',
      accent: 'text-green-700',
      border: 'border-green-700',
    },
    fonts: {
      heading: 'font-cormorant',
      body: 'font-poppins',
    },
    icon: 'leaf',
  },
  {
    id: 'cosmic',
    name: 'Cosmic Wonder',
    colors: {
      background: 'bg-[#0E103D]',
      text: 'text-indigo-200',
      heading: 'text-white',
      accent: 'text-purple-400',
      border: 'border-purple-400',
    },
    fonts: {
      heading: 'font-poppins',
      body: 'font-poppins',
    },
    icon: 'star',
  },
    {
    id: 'doodle',
    name: 'Playful Doodles',
    colors: {
      background: 'bg-yellow-50',
      text: 'text-slate-600',
      heading: 'text-sky-600',
      accent: 'text-orange-500',
      border: 'border-pink-400',
    },
    fonts: {
      heading: 'font-kalam',
      body: 'font-kalam',
    },
    icon: 'sun',
  },
];

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: 'family',
    name: 'Family (Original)',
    prompts: {
      morning: 'Today I thank God for:',
      midday: 'What made me smile today?',
      evening: 'One small act of kindness I did today:',
    },
  },
  {
    id: 'secular',
    name: 'General Mindfulness',
    prompts: {
        morning: 'Today I am grateful for:',
        midday: 'A moment of joy I experienced was:',
        evening: 'Something I did for someone else today:',
    },
  },
  {
    id: 'individual',
    name: 'Individual (Self-Growth)',
    prompts: {
      morning: 'A challenge I am ready to overcome today:',
      midday: 'Something new I learned about myself:',
      evening: 'A small goal I am working towards:',
    },
  },
  {
    id: 'kids',
    name: 'For Kids',
    prompts: {
      morning: 'My favorite part of my day was...',
      midday: 'Who made me laugh today?',
      evening: 'Doodle your gratitude!',
    },
  },
  {
    id: 'couples',
    name: 'For Couples',
    prompts: {
      morning: "What's one thing I appreciate about my partner today?",
      midday: 'A shared memory that made me smile:',
      evening: 'Our shared goal for tomorrow is:',
    },
  },
];

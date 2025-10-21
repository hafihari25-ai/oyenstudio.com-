import React from 'react';
import type { CustomizationState } from '../types';
import { THEMES, AUDIENCE_PROFILES } from '../constants';
import { CustomizationSection } from './CustomizationSection';

interface SidebarProps {
  customization: CustomizationState;
  setCustomization: React.Dispatch<React.SetStateAction<CustomizationState>>;
  onThemeChange: (themeId: string) => void;
  onAudienceChange: (audienceId: string) => void;
  onPromptChange: (section: keyof CustomizationState['prompts'], value: string) => void;
  onFamilyMemberChange: (index: number, value: string) => void;
  addFamilyMember: () => void;
  removeFamilyMember: (index: number) => void;
  onGenerateQuote: () => void;
  isGeneratingQuote: boolean;
  onPageSizeChange: (size: 'letter' | 'a4') => void;
  onDateChange: (type: 'start' | 'end', value: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  customization,
  setCustomization,
  onThemeChange,
  onAudienceChange,
  onPromptChange,
  onFamilyMemberChange,
  addFamilyMember,
  removeFamilyMember,
  onGenerateQuote,
  isGeneratingQuote,
  onPageSizeChange,
  onDateChange,
}) => {
  return (
    <aside id="sidebar" className="w-full lg:w-96 bg-white p-6 overflow-y-auto shadow-lg flex-shrink-0">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Journal Customizer</h1>

      <CustomizationSection title="Personalization">
        <label className="block text-sm font-medium text-gray-700">Journal Title</label>
        <input
          type="text"
          value={customization.title}
          onChange={(e) => setCustomization(prev => ({...prev, title: e.target.value}))}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        <label className="block text-sm font-medium text-gray-700 mt-4">Subtitle</label>
        <input
          type="text"
          value={customization.subtitle}
          onChange={(e) => setCustomization(prev => ({...prev, subtitle: e.target.value}))}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        />

        <label className="block text-sm font-medium text-gray-700 mt-4">Start Date</label>
        <input
          type="date"
          value={customization.startDate}
          onChange={(e) => onDateChange('start', e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        <label className="block text-sm font-medium text-gray-700 mt-4">End Date</label>
        <input
          type="date"
          value={customization.endDate}
          onChange={(e) => onDateChange('end', e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </CustomizationSection>

      <CustomizationSection title="Thematic & Visual">
        <label className="block text-sm font-medium text-gray-700">Theme</label>
        <select
          value={customization.theme.id}
          onChange={(e) => onThemeChange(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          {THEMES.map(theme => (
            <option key={theme.id} value={theme.id}>{theme.name}</option>
          ))}
        </select>
      </CustomizationSection>

      <CustomizationSection title="Content & Prompts">
         <label className="block text-sm font-medium text-gray-700">Audience Profile</label>
        <select
          value={customization.audience.id}
          onChange={(e) => onAudienceChange(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          {AUDIENCE_PROFILES.map(profile => (
            <option key={profile.id} value={profile.id}>{profile.name}</option>
          ))}
        </select>
        
        <h4 className="text-md font-semibold text-gray-800 mt-6 mb-2">Editable Prompts</h4>
        <label className="block text-sm font-medium text-gray-700">Morning Prompt</label>
        <input
          type="text"
          value={customization.prompts.morning}
          onChange={(e) => onPromptChange('morning', e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        <label className="block text-sm font-medium text-gray-700 mt-4">Midday Prompt</label>
        <input
          type="text"
          value={customization.prompts.midday}
          onChange={(e) => onPromptChange('midday', e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        <label className="block text-sm font-medium text-gray-700 mt-4">Evening Prompt</label>
        <input
          type="text"
          value={customization.prompts.evening}
          onChange={(e) => onPromptChange('evening', e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />

        <h4 className="text-md font-semibold text-gray-800 mt-6 mb-2">Inspirational Quote</h4>
        <textarea
          value={customization.inspirationalQuote}
          onChange={(e) => setCustomization(prev => ({...prev, inspirationalQuote: e.target.value}))}
          rows={3}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
        <button
            onClick={onGenerateQuote}
            disabled={isGeneratingQuote}
            className="mt-2 w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-indigo-300 transition"
        >
            {isGeneratingQuote ? 'Generating...' : '✨ Generate with AI'}
        </button>
      </CustomizationSection>

      <CustomizationSection title="Structure">
        <label className="block text-sm font-medium text-gray-700">Page Size</label>
        <select
          value={customization.pageSize}
          onChange={(e) => onPageSizeChange(e.target.value as 'letter' | 'a4')}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="letter">Letter (8.5" x 11")</option>
          <option value="a4">A4 (210mm x 297mm)</option>
        </select>

        <h4 className="text-md font-semibold text-gray-800 pt-4 mb-2">Family/Group Members</h4>
        {customization.familyMembers.map((member, index) => (
          <div key={index} className="flex items-center space-x-2 mb-2">
            <input
              type="text"
              value={member}
              onChange={(e) => onFamilyMemberChange(index, e.target.value)}
              className="block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
            <button onClick={() => removeFamilyMember(index)} className="p-2 text-red-500 hover:text-red-700">
              &times;
            </button>
          </div>
        ))}
        <button onClick={addFamilyMember} className="mt-2 w-full bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition">
          + Add Member
        </button>
      </CustomizationSection>
    </aside>
  );
};
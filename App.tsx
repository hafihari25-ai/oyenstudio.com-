import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { JournalPreview } from './components/JournalPreview';
import type { CustomizationState, Theme, AudienceProfile, PrintSettings } from './types';
import { THEMES, AUDIENCE_PROFILES } from './constants';
import { generateInspirationalQuote } from './services/geminiService';
import { PrintSettingsModal } from './components/PrintSettingsModal';

const App: React.FC = () => {
  const [customization, setCustomization] = useState<CustomizationState>({
    title: 'The Mindful Family Reflection Journal',
    subtitle: '"Paws for Gratitude"',
    theme: THEMES[0],
    audience: AUDIENCE_PROFILES[0],
    prompts: AUDIENCE_PROFILES[0].prompts,
    familyMembers: ['Parent 1', 'Parent 2', 'Child 1', 'Child 2', 'Child 3'],
    inspirationalQuote: 'Start your day with a thankful heart — it shapes how you see everything.',
    pageSize: 'letter',
    startDate: '',
    endDate: '',
  });
  const [isGeneratingQuote, setIsGeneratingQuote] = useState(false);
  const [printSettings, setPrintSettings] = useState<PrintSettings>({
    includeCover: true,
    includeDaily: true,
    includeWeekly: true,
  });
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);


  React.useEffect(() => {
    document.body.classList.remove('page-size-letter', 'page-size-a4');
    document.body.classList.add(`page-size-${customization.pageSize}`);
    return () => {
        document.body.classList.remove(`page-size-${customization.pageSize}`);
    }
  }, [customization.pageSize]);


  const handleThemeChange = useCallback((themeId: string) => {
    const newTheme = THEMES.find(t => t.id === themeId) || THEMES[0];
    setCustomization(prev => ({ ...prev, theme: newTheme }));
  }, []);

  const handleAudienceChange = useCallback((audienceId: string) => {
    const newAudience = AUDIENCE_PROFILES.find(a => a.id === audienceId) || AUDIENCE_PROFILES[0];
    setCustomization(prev => ({
      ...prev,
      audience: newAudience,
      prompts: { ...newAudience.prompts },
    }));
  }, []);

  const handlePromptChange = useCallback((section: keyof CustomizationState['prompts'], value: string) => {
    setCustomization(prev => ({
      ...prev,
      prompts: { ...prev.prompts, [section]: value },
    }));
  }, []);

  const handleFamilyMemberChange = useCallback((index: number, value: string) => {
    setCustomization(prev => {
      const newFamilyMembers = [...prev.familyMembers];
      newFamilyMembers[index] = value;
      return { ...prev, familyMembers: newFamilyMembers };
    });
  }, []);

  const addFamilyMember = useCallback(() => {
    setCustomization(prev => ({
      ...prev,
      familyMembers: [...prev.familyMembers, `Member ${prev.familyMembers.length + 1}`],
    }));
  }, []);

  const removeFamilyMember = useCallback((index: number) => {
    setCustomization(prev => ({
      ...prev,
      familyMembers: prev.familyMembers.filter((_, i) => i !== index),
    }));
  }, []);
  
  const handleGenerateQuote = useCallback(async () => {
    setIsGeneratingQuote(true);
    try {
        const themeName = customization.theme.name;
        const quote = await generateInspirationalQuote(themeName);
        setCustomization(prev => ({...prev, inspirationalQuote: quote}));
    } catch (error) {
        console.error("Failed to generate quote:", error);
        setCustomization(prev => ({...prev, inspirationalQuote: "Kindness is contagious — leave a little trail wherever you go."}));
    } finally {
        setIsGeneratingQuote(false);
    }
  }, [customization.theme.name]);

  const handlePageSizeChange = useCallback((size: 'letter' | 'a4') => {
    setCustomization(prev => ({ ...prev, pageSize: size }));
  }, []);

  const handleDateChange = useCallback((type: 'start' | 'end', value: string) => {
    setCustomization(prev => ({
        ...prev,
        [type === 'start' ? 'startDate' : 'endDate']: value,
    }));
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-100 overflow-hidden">
      <Sidebar
        customization={customization}
        setCustomization={setCustomization}
        onThemeChange={handleThemeChange}
        onAudienceChange={handleAudienceChange}
        onPromptChange={handlePromptChange}
        onFamilyMemberChange={handleFamilyMemberChange}
        addFamilyMember={addFamilyMember}
        removeFamilyMember={removeFamilyMember}
        onGenerateQuote={handleGenerateQuote}
        isGeneratingQuote={isGeneratingQuote}
        onPageSizeChange={handlePageSizeChange}
        onDateChange={handleDateChange}
      />
      <main className="flex-1 p-4 md:p-8 overflow-auto bg-gray-200 flex items-center justify-center">
        <JournalPreview 
          {...customization} 
          printSettings={printSettings}
          onOpenPrintSettings={() => setIsPrintModalOpen(true)}
        />
      </main>
       {isPrintModalOpen && (
        <PrintSettingsModal
          settings={printSettings}
          onSettingsChange={setPrintSettings}
          onClose={() => setIsPrintModalOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
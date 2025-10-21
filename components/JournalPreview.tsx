import React from 'react';
import type { CustomizationState, PrintSettings } from '../types';
import { Icon } from './Icon';

const Line: React.FC = () => <div className="h-px bg-gray-300 w-full my-4"></div>;

interface JournalPreviewProps extends CustomizationState {
  printSettings: PrintSettings;
  onOpenPrintSettings: () => void;
}

export const JournalPreview: React.FC<JournalPreviewProps> = ({
  title,
  subtitle,
  theme,
  prompts,
  familyMembers,
  inspirationalQuote,
  pageSize,
  startDate,
  endDate,
  printSettings,
  onOpenPrintSettings,
}) => {
  const { colors, fonts, icon } = theme;

  const handlePrint = () => {
    window.print();
  };
  
  const aspectRatios = {
    letter: 'aspect-[8.5/11]',
    a4: 'aspect-[210/297]',
  };
  
  return (
    <div id="journal-preview-container" className="w-full h-full flex flex-col items-center">
      <div 
        id="journal-preview"
        className={`w-[95%] md:w-full md:max-w-2xl ${aspectRatios[pageSize]} ${colors.background} ${colors.text} ${fonts.body} shadow-2xl rounded-lg overflow-y-auto overflow-x-hidden`}
      >
        {/* Cover Page */}
        <div className={`journal-page relative flex flex-col justify-center h-full text-center p-8 md:p-12 ${!printSettings.includeCover && 'print:hidden'}`}>
            <Icon type={icon} className={`absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50`} />
            <Icon type={icon} className={`absolute bottom-4 right-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50 transform -scale-x-1`} />
            
            <header className="py-4 md:py-8">
                <h1 className={`text-4xl md:text-5xl ${fonts.heading} ${colors.heading}`}>{title}</h1>
                <h2 className={`text-xl md:text-2xl mt-4 ${fonts.body} ${colors.accent}`}>{subtitle}</h2>
                {startDate && endDate && (
                <p className="mt-4 text-base md:text-lg">
                    {new Date(startDate).toLocaleDateString(undefined, { timeZone: 'UTC' })} &ndash; {new Date(endDate).toLocaleDateString(undefined, { timeZone: 'UTC' })}
                </p>
                )}
            </header>

            <main className="flex-grow flex flex-col justify-center items-center">
                <p className="mt-4 md:mt-8 text-base md:text-lg italic max-w-md">Pause, reflect, and be grateful — one small moment at a time.</p>
            </main>
            
            <footer className="pt-4 md:py-8">
                <p className="text-sm md:text-md italic">{inspirationalQuote}</p>
            </footer>
        </div>

        {/* Daily Reflection Page */}
        <div className={`journal-page relative flex flex-col h-full text-center p-8 md:p-12 ${!printSettings.includeDaily && 'print:hidden'}`}>
            <Icon type={icon} className={`absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50`} />
            <Icon type={icon} className={`absolute bottom-4 right-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50 transform -scale-x-1`} />
            
            <header className="py-4">
                <h3 className={`text-2xl md:text-3xl ${fonts.heading} ${colors.accent}`}>Daily Reflection</h3>
            </header>

            <main className="flex-grow space-y-8 md:space-y-12 text-left px-4 md:px-8 mt-4">
                <div>
                    <h3 className={`text-xl md:text-2xl text-center mb-4 ${fonts.heading} ${colors.accent}`}>Morning Intentions</h3>
                    <p className="font-semibold text-sm md:text-base">{prompts.morning}</p>
                    <Line />
                    <Line />
                    <Line />
                    <Line />
                </div>
                <div>
                    <h3 className={`text-xl md:text-2xl text-center mb-4 ${fonts.heading} ${colors.accent}`}>Midday Pause</h3>
                    <p className="font-semibold text-sm md:text-base">{prompts.midday}</p>
                    <Line />
                    <Line />
                    <Line />
                </div>
                <div>
                    <h3 className={`text-xl md:text-2xl text-center mb-4 ${fonts.heading} ${colors.accent}`}>Evening Reflection</h3>
                    <p className="font-semibold text-sm md:text-base">{prompts.evening}</p>
                    <Line />
                    <Line />
                    <Line />
                </div>
            </main>
            
            <footer className="mt-auto pt-8">
                 <p className="text-xs md:text-sm">From Oyen Studio — Being Calm in the Fast World</p>
            </footer>
        </div>

        {/* Weekly Gratitude Page */}
        <div className={`journal-page relative flex flex-col h-full text-center pt-12 md:pt-20 p-8 md:p-12 ${!printSettings.includeWeekly && 'print:hidden'}`}>
            <Icon type={icon} className={`absolute top-4 left-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50`} />
            <Icon type={icon} className={`absolute bottom-4 right-4 w-12 h-12 md:w-16 md:h-16 ${colors.accent} opacity-50 transform -scale-x-1`} />
            <h3 className={`text-2xl md:text-3xl mb-8 ${fonts.heading} ${colors.accent}`}>Weekly Family Gratitude Circle</h3>
            <p className="text-base md:text-lg italic mb-10">Together, we thank, we smile, we grow.</p>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm md:text-base">
                    <thead>
                        <tr>
                            {familyMembers.map((member, index) => (
                                <th key={index} className={`p-2 md:p-3 border ${colors.border} ${fonts.heading} ${colors.accent} bg-opacity-10 ${colors.background === 'bg-[#0E103D]' ? 'bg-white/10' : colors.accent.replace('text-','bg-') }`}>
                                    {member}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            {familyMembers.map((_, index) => (
                                <td key={index} className={`h-32 md:h-40 border ${colors.border}`}></td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
            <p className="mt-auto pt-10 text-xs md:text-sm">From Oyen Studio — Being Calm in the Fast World</p>
        </div>

      </div>
       <div className="flex items-center space-x-2 mt-4">
        <button
          id="settings-button"
          onClick={onOpenPrintSettings}
          className="p-2 bg-gray-600 text-white rounded-lg shadow-md hover:bg-gray-700 transition"
          aria-label="Print Settings"
          >
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
        <button 
          id="print-button"
          onClick={handlePrint}
          className="flex-grow bg-blue-600 text-white py-2 px-6 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Print / Save as PDF
        </button>
       </div>
    </div>
  );
};
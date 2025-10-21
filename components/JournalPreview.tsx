import React from 'react';
import type { CustomizationState } from '../types';
import { Icon } from './Icon';

const Line: React.FC = () => <div className="h-px bg-gray-300 w-full my-4"></div>;

export const JournalPreview: React.FC<CustomizationState> = ({
  title,
  subtitle,
  theme,
  prompts,
  familyMembers,
  inspirationalQuote,
  pageSize,
  startDate,
  endDate,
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
        <div className={`journal-page relative flex flex-col justify-center h-full text-center p-8 md:p-12`}>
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
        <div className={`journal-page relative flex flex-col h-full text-center p-8 md:p-12`}>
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
        <div className="journal-page relative flex flex-col h-full text-center pt-12 md:pt-20 p-8 md:p-12">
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
       <button 
          id="print-button"
          onClick={handlePrint}
          className="mt-4 bg-blue-600 text-white py-2 px-6 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Print / Save as PDF
        </button>
    </div>
  );
};
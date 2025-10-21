
import React from 'react';

interface CustomizationSectionProps {
  title: string;
  children: React.ReactNode;
}

export const CustomizationSection: React.FC<CustomizationSectionProps> = ({ title, children }) => (
  <div className="mb-8 pb-8 border-b border-gray-200 last:border-b-0">
    <h3 className="text-lg font-semibold text-gray-500 mb-4">{title}</h3>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

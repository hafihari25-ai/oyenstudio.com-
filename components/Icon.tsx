
import React from 'react';
import type { IconType } from '../types';

interface IconProps {
  type: IconType;
  className?: string;
}

const Paw: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 60C40 60 30 50 30 40C30 30 40 20 50 20C60 20 70 30 70 40C70 50 60 60 50 60Z M25 75C20 75 15 70 15 65C15 60 20 55 25 55C30 55 35 60 35 65C35 70 30 75 25 75Z M45 85C40 85 35 80 35 75C35 70 40 65 45 65C50 65 55 70 55 75C55 80 50 85 45 85Z M65 85C60 85 55 80 55 75C55 70 60 65 65 65C70 65 75 70 75 75C75 80 70 85 65 85Z M85 75C80 75 75 70 75 65C75 60 80 55 85 55C90 55 95 60 95 65C95 70 90 75 85 75Z"/>
  </svg>
);

const Leaf: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 13.5C2 15.5 3.75 17.25 3.75 17.25C3.75 17.25 17 8 17 8Z"/>
  </svg>
);

const Star: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
    </svg>
);

const Sun: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41l1.06 1.06c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.02 0-1.41-.39-.39-1.02-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.02 0-1.41-.39-.39-1.02-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l1.06-1.06z"/>
    </svg>
);


const icons: Record<IconType, React.FC<{ className?: string }>> = {
  paw: Paw,
  leaf: Leaf,
  star: Star,
  sun: Sun,
  heart: Star, // Placeholder
  moon: Star, // Placeholder
};

export const Icon: React.FC<IconProps> = ({ type, className }) => {
  const IconComponent = icons[type] || Paw;
  return <IconComponent className={className} />;
};

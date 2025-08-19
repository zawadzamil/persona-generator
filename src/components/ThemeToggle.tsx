import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all duration-200 transform hover:scale-110"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6">
        <span 
          className={`absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-100 rotate-0' : 'opacity-0 rotate-180'
          }`}
        >
          ☀️
        </span>
        <span 
          className={`absolute inset-0 transition-all duration-300 ${
            isDark ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
          }`}
        >
          🌙
        </span>
      </div>
    </button>
  );
};

export default ThemeToggle;

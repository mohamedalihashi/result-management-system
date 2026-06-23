import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-all duration-300 shadow-sm hover:scale-105 active:scale-95"
      aria-label="Toggle Dark Mode"
    >
      {darkMode ? (
        <Sun className="h-5.5 w-5.5 text-amber-500 animate-spin-slow" />
      ) : (
        <Moon className="h-5.5 w-5.5 text-blue-600" />
      )}
    </button>
  );
}

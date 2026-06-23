import React from 'react';
import { Menu, Bell } from 'lucide-react';

export default function Navbar({ setSidebarOpen }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left side: Hamburger menu for mobile */}
        <div className="flex items-center">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -ml-2 mr-2 lg:hidden rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            <Menu className="h-6 w-6" />
          </button>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 hidden sm:block">
            Student Analytics Overview
          </h2>
        </div>

        {/* Right side: Actions & Profile */}
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-300 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white dark:border-slate-900"></span>
          </button>
          
          <div className="flex items-center gap-3 border-l border-slate-200 dark:border-slate-800 pl-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer">
              AD
            </div>
            <div className="hidden sm:block text-left leading-none cursor-pointer">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Admin Portal</p>
              <p className="text-[10px] font-medium text-slate-400 dark:text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

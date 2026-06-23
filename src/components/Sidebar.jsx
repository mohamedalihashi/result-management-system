import React from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, LayoutDashboard, Users, BookOpen, Layers, CheckSquare, ClipboardList, LogOut, Settings } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';

export default function Sidebar({ darkMode, setDarkMode, sidebarOpen, setSidebarOpen, handleLogout }) {
  const closeSidebar = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Classes', path: '/classes', icon: Layers },
    { name: 'Subjects', path: '/subjects', icon: BookOpen },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Exams', path: '/exams', icon: CheckSquare },
    { name: 'Marks', path: '/marks', icon: ClipboardList },
    { name: 'Results', path: '/results', icon: GraduationCap },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-50 transition-transform duration-300 ease-in-out flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}>
        
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-slate-200/80 dark:border-slate-800 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-lg text-white shadow-md shadow-blue-500/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent leading-none">
                ResultHub
              </h1>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
          
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${
                isActive && item.path !== '/' ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400' :
                isActive && item.path === '/' && window.location.pathname === '/' ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400' :
                'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <item.icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          ))}

          <button className="w-full mt-4 flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
            <Settings size={18} />
            <span>Settings</span>
          </button>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-4 flex-shrink-0 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between px-2">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Theme</span>
            <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
          
          <button onClick={handleLogout} className="flex w-full items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

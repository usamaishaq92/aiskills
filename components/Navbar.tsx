
import React from 'react';

interface NavbarProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ darkMode, toggleTheme }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass dark:glass border-b border-black/5 dark:border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2 group cursor-pointer">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <i className="fas fa-brain text-white"></i>
          </div>
          <span className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white uppercase">USAMA ISHAQ</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#skills" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Projects</a>
          </div>
          
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-yellow-400 hover:ring-2 ring-blue-500/50 transition-all"
            aria-label="Toggle Theme"
          >
            <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

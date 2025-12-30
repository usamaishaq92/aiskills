
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
            <i className="fas fa-brain text-[10px] text-white"></i>
          </div>
          <span className="text-sm font-black tracking-tighter text-slate-900 dark:text-white">USAMA ISHAQ</span>
        </div>
        
        <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-blue-600 dark:hover:text-white transition-colors">X / Twitter</a>
        </div>
        
        <p className="text-slate-400 dark:text-slate-600 text-[10px] mt-4 md:mt-0 font-bold uppercase">
          &copy; 2024 Usama Ishaq. Built with Precision.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

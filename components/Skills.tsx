
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">Technical Prowess</h2>
          <div className="h-1 w-12 bg-blue-600 mb-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, index) => (
            <div key={index} className="p-6 rounded-2xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 hover:border-blue-500/50 transition-all group cursor-default shadow-sm hover:shadow-xl hover:shadow-blue-500/5">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <i className={`fas ${skill.icon} text-blue-600 dark:text-blue-400 group-hover:text-white text-xl`}></i>
                </div>
                <div>
                  <h3 className="text-slate-900 dark:text-white font-bold">{skill.name}</h3>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">{skill.category}</span>
                </div>
              </div>
              <div className="relative h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-blue-600 rounded-full transition-all duration-700 ease-out group-hover:!w-full shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <div className="mt-3 flex justify-between items-center">
                <span className="text-[10px] text-slate-400 uppercase font-bold group-hover:text-blue-600 transition-colors">Proficiency</span>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

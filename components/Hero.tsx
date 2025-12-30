
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="pt-40 pb-20 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold border border-blue-500/20 uppercase tracking-widest">
          Portfolio & AI Research
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 leading-tight">
          Hi, I'm <span className="text-blue-600">Usama Ishaq</span>
        </h1>
        <p className="text-xl font-semibold text-slate-700 dark:text-slate-200 mb-4">
          AI Engineer & Architect
        </p>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-2xl mx-auto">
          Specializing in production-grade Generative AI, Agentic workflows, and high-performance Machine Learning systems.
        </p>
        <div className="flex justify-center space-x-4">
            <div className="h-1 w-20 bg-blue-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

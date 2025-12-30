
import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';

type FilterType = 'all' | ProjectCategory;

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const genProjects = PROJECTS.filter(p => p.category === 'generative');
  const agentProjects = PROJECTS.filter(p => p.category === 'agentic');

  const filterButtons: { label: string; value: FilterType; icon: string }[] = [
    { label: 'All Projects', value: 'all', icon: 'fa-layer-group' },
    { label: 'Generative AI', value: 'generative', icon: 'fa-wand-magic-sparkles' },
    { label: 'Agentic AI', value: 'agentic', icon: 'fa-robot' },
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-slate-100/30 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 uppercase tracking-tight">Projects</h2>
            <div className="h-1 w-16 bg-blue-600"></div>
          </div>

          {/* Filter UI */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-slate-200/50 dark:bg-slate-800/50 rounded-2xl w-fit">
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                onClick={() => setActiveFilter(btn.value)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === btn.value
                    ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-lg scale-105'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                <i className={`fas ${btn.icon}`}></i>
                <span>{btn.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Generative AI Section */}
        {(activeFilter === 'all' || activeFilter === 'generative') && (
          <div className={`mb-24 transition-all duration-500 transform ${activeFilter === 'generative' ? 'translate-y-0 opacity-100' : ''}`}>
            <div className="flex items-center space-x-3 mb-10">
              <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center">
                <i className="fas fa-wand-magic-sparkles text-purple-600 dark:text-purple-400"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">Generative AI Showcase</h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {genProjects.map((project) => (
                <div key={project.id} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 shadow-sm hover:shadow-2xl hover:scale-[1.02] hover:border-blue-500/40 transition-all duration-300 ease-out">
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      className="w-full h-full"
                      src={project.videoUrl}
                      title={project.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-black uppercase tracking-wider px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Agentic AI Section */}
        {(activeFilter === 'all' || activeFilter === 'agentic') && (
          <div className={`transition-all duration-500 transform ${activeFilter === 'agentic' ? 'translate-y-0 opacity-100' : ''}`}>
            <div className="flex items-center space-x-3 mb-10">
              <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center">
                <i className="fas fa-robot text-blue-600 dark:text-blue-400"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">Agentic Systems & Implementation</h3>
            </div>

            <div className="space-y-12">
              {agentProjects.map((project) => (
                <div key={project.id} className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/5 flex flex-col md:flex-row shadow-sm hover:shadow-xl hover:scale-[1.01] hover:border-blue-500/40 transition-all duration-300 ease-out">
                  <div className="md:w-1/3 h-64 md:h-auto overflow-hidden">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="md:w-2/3 p-8 md:p-12">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-black uppercase tracking-wider px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h4>
                    <div className="space-y-6">
                      <div>
                        <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Overview</h5>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      <div>
                        <h5 className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">Implementation Details</h5>
                        <p className="text-slate-600 dark:text-slate-300 italic border-l-2 border-blue-500/30 pl-4 py-1">
                          {project.implementation}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;

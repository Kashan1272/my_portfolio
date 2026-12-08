import React from 'react';
import { GraduationCap, Building2, School, Calendar, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { AnimatedSection } from './AnimatedSection';

const getEduIcon = (iconName: string) => {
  switch (iconName) {
    case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-teal-500" />;
    case 'Building2': return <Building2 className="w-6 h-6 text-teal-500" />;
    case 'School': return <School className="w-6 h-6 text-teal-500" />;
    default: return <GraduationCap className="w-6 h-6 text-teal-500" />;
  }
};

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative bg-slate-100/70 dark:bg-zinc-950/60 border-t border-b border-slate-200 dark:border-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">// ACADEMICS</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <GraduationCap className="w-7 h-7 text-teal-500" />
              <span>My <span className="text-teal-500">Education</span></span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Academic milestones building strong mathematical, AI, and engineering fundamentals.
            </p>
          </div>
        </AnimatedSection>

        {/* Education Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {educationData.map((item, idx) => (
            <AnimatedSection
              key={idx}
              animation="fade-up"
              delay={idx * 0.12}
              amount={0.2}
            >
              <div className="glass-card rounded-2xl p-6 border border-slate-300 dark:border-zinc-800/80 hover:border-teal-500/50 flex flex-col justify-between transition-all group relative overflow-hidden shadow-sm h-full">
                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-500 opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Icon & Period Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800">
                      {getEduIcon(item.icon)}
                    </div>
                    {item.period && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 border-teal-300 dark:bg-teal-950/60 dark:border-teal-800/50 border text-[11px] font-mono text-teal-800 dark:text-teal-300">
                        <Calendar className="w-3 h-3" />
                        {item.period}
                      </span>
                    )}
                  </div>

                  {/* Degree & Institution */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-teal-500 transition-colors">
                    {item.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-zinc-400 leading-snug mb-3">
                    {item.institution}
                  </p>

                  {item.details && (
                    <p className="text-xs text-slate-500 dark:text-zinc-500 leading-relaxed pt-2 border-t border-slate-200 dark:border-zinc-800/60">
                      {item.details}
                    </p>
                  )}
                </div>

                {/* Card Footer Tag */}
                <div className="mt-6 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-zinc-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-teal-500" />
                    VERIFIED DEGREE
                  </span>
                  <span>0{idx + 1}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};
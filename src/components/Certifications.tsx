import React from 'react';
import { Award, Server, Bot, Code, Brain, BarChart3, CheckCircle2 } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import { AnimatedSection } from './AnimatedSection';

const getCertIcon = (iconName: string) => {
  switch (iconName) {
    case 'Server': return <Server className="w-6 h-6 text-teal-500" />;
    case 'Bot': return <Bot className="w-6 h-6 text-teal-500" />;
    case 'Code': return <Code className="w-6 h-6 text-teal-500" />;
    case 'Brain': return <Brain className="w-6 h-6 text-teal-500" />;
    case 'BarChart3': return <BarChart3 className="w-6 h-6 text-teal-500" />;
    default: return <Award className="w-6 h-6 text-teal-500" />;
  }
};

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">// CREDENTIALS</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <Award className="w-7 h-7 text-teal-500" />
              <span>Certifications & <span className="text-teal-500">Honors</span></span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Industry & institutional certifications validating expertise in Machine Learning, Python & Cloud Analytics.
            </p>
          </div>
        </AnimatedSection>

        {/* Certifications Badge Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {certificationsData.map((cert, idx) => (
            <AnimatedSection
              key={idx}
              animation="zoom-in"
              delay={idx * 0.08}
              amount={0.2}
            >
              <div className="glass-card rounded-2xl p-6 border border-slate-300 dark:border-zinc-800/80 hover:border-teal-500/50 flex flex-col items-center text-center justify-between transition-all group shadow-sm h-full">
                <div className="w-full flex flex-col items-center">
                  {/* Medal Badge Container */}
                  <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 flex items-center justify-center mb-4 group-hover:border-teal-500/50 group-hover:scale-110 transition-all">
                    {getCertIcon(cert.icon)}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-teal-500 transition-colors">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
                    {cert.issuer}
                  </p>
                </div>

                {/* Verified Tag */}
                <div className="mt-6 pt-3 border-t border-slate-200 dark:border-zinc-800/60 w-full flex items-center justify-center gap-1 text-[10px] font-mono text-slate-500 dark:text-zinc-500 uppercase">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>VERIFIED</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

      </div>
    </section>
  );
};
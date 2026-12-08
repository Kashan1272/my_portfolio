import React from "react";
import { Briefcase, Calendar, Building, CheckCircle2 } from "lucide-react";
import { experienceData } from "../data/portfolioData";
import { AnimatedSection } from "./AnimatedSection";

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-24 relative bg-slate-50 dark:bg-zinc-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="section-head flex flex-col items-center text-center space-y-2 mb-16">
            <span className="text-xs font-mono text-teal-500 uppercase tracking-widest">
              // WORK HISTORY
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
              <Briefcase className="w-7 h-7 text-teal-500" />
              <span>
                My <span className="text-teal-500">Experience</span>
              </span>
            </h2>
            <div className="section-rule" aria-hidden="true" />
            <p className="text-slate-600 dark:text-zinc-500 text-sm max-w-xl">
              Hands-on professional engineering experience in backend systems
              and AI automation workflows.
            </p>
          </div>
        </AnimatedSection>

        {/* Experience Cards Grid */}
        <div className="exp-timeline flex flex-col gap-8 max-w-4xl mx-auto">
          {experienceData.map((exp, idx) => (
            <AnimatedSection
              key={idx}
              animation="fade-left"
              delay={idx * 0.15}
              amount={0.2}
              className="exp-item"
            >
              <div className="glass-card rounded-2xl p-8 border border-slate-300 dark:border-zinc-800/80 hover:border-teal-500/50 transition-all flex flex-col justify-between group shadow-sm h-full">
                <div>
                  {/* Header Info */}
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-slate-200 dark:border-zinc-800/80">
                    <div>
                      <span className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold uppercase tracking-wider block mb-1">
                        {exp.company}
                      </span>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {exp.role}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-zinc-900 border border-slate-300 dark:border-zinc-800 text-xs font-mono text-slate-700 dark:text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-teal-500" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Bullet Points */}
                  <ul className="space-y-3 mb-3">
                    {exp.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-3 text-sm text-slate-700 dark:text-zinc-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-1" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Tag */}
                <div className="mt-2 pt-4 border-t border-slate-200 dark:border-zinc-900/80 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-zinc-500">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-teal-500" />
                    PRACTICAL ENGINEERING
                  </span>
                  <span>EXP_0{idx + 1}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

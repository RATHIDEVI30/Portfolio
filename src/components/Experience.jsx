import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    role: "Salesforce Developer Intern",
    company: "Winfomi",
    period: "Aug 2025 – Jan 2026",
    location: "Remote / Hybrid",
    description: "Contributed to the Project Help Agent by developing AI-based task similarity features using Apex to enhance workflow automation.",
    highlights: [
      "Designed and implemented Apex triggers and controllers to process and match similar project issues.",
      "Integrated lightweight AI task similarity endpoints to optimize automated support ticket routing.",
      "Collaborated with project managers to refine agentic workflow models and improve process automation efficiency."
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-500 to-teal-400 bg-clip-text text-transparent inline-block"
          >
            Experience
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-teal-400 mx-auto mt-2 origin-center rounded-full"
          />
        </div>

        {/* Experience Timeline */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative pl-8 sm:pl-10 border-l border-slate-200 dark:border-slate-800/80"
            >
              {/* Timeline marker */}
              <span className="absolute -left-5 top-1 p-2.5 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-400 shadow-md flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-violet-500" />
              </span>

              {/* Card wrapper */}
              <motion.div 
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 sm:p-8 border border-slate-200/50 dark:border-white/5 shadow-md shadow-slate-100/50 dark:shadow-none hover:shadow-xl dark:hover:border-violet-500/20 hover:border-teal-400/20 transition-all duration-300"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-teal-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-base font-semibold text-teal-500 dark:text-teal-400">
                      {exp.company}
                    </p>
                  </div>
                  
                  {/* Meta badges */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Primary Description */}
                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed italic">
                  "{exp.description}"
                </p>

                {/* Highlights Bulletins */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Key Contributions:
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                        <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                        <span className="leading-normal">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;

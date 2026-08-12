import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, BookmarkCheck, Star } from 'lucide-react';

const certifications = [
  {
    title: "MongoDB Associate Developer Certified",
    date: "May 2025",
    authority: "MongoDB Inc."
  },
  {
    title: "Java SE 17 Developer",
    date: "March 2026",
    authority: "Oracle"
  }
];

const achievements = [
  {
    title: "2nd Prize – Web Designing",
    subtitle: "Zelos'24, KSR College of Technology",
    date: "Nov 2024",
    prize: true
  },
  {
    title: "Participant – Only Founders Hackathon",
    subtitle: "48-hour Hackathon, VIT Chennai",
    date: "2025"
  },
  {
    title: "Participant – Chemovate 2k25",
    subtitle: "CIT Coimbatore",
    date: "2025"
  },
  {
    title: "Participant – Hackbuzz'25",
    subtitle: "KEC 24-Hour Hackathon",
    date: "2025"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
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
            Certificates & Accomplishments
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-teal-400 mx-auto mt-2 origin-center rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-violet-500" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                Professional Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 6 }}
                  className="glass p-5 rounded-2xl border border-slate-200/50 dark:border-white/5 flex gap-4 items-start shadow-sm hover:shadow-md dark:hover:border-violet-500/20 hover:border-teal-400/20 transition-all duration-300"
                >
                  <span className="p-2 rounded-xl bg-violet-500/10 text-violet-500 flex items-center justify-center shrink-0 mt-1">
                    <BookmarkCheck className="w-5 h-5" />
                  </span>
                  
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-slate-800 dark:text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Issuer: <strong className="text-slate-600 dark:text-slate-300">{cert.authority}</strong>
                    </p>
                    <span className="inline-block text-xs font-semibold px-2 py-0.5 mt-3 rounded bg-teal-500/10 text-teal-500">
                      {cert.date}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="w-6 h-6 text-teal-400" />
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                Hackathons & Awards
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {achievements.map((ach, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.01 }}
                  className={`glass p-5 rounded-2xl border flex gap-4 items-start shadow-sm hover:shadow-md transition-all duration-300 ${
                    ach.prize 
                      ? 'border-yellow-500/30 bg-yellow-500/[0.01] hover:border-yellow-500/50' 
                      : 'border-slate-200/50 dark:border-white/5 dark:hover:border-teal-400/20 hover:border-teal-400/20'
                  }`}
                >
                  <span className={`p-2 rounded-xl flex items-center justify-center shrink-0 mt-1 ${
                    ach.prize 
                      ? 'bg-yellow-500/15 text-yellow-500' 
                      : 'bg-teal-500/10 text-teal-500'
                  }`}>
                    {ach.prize ? <Trophy className="w-5 h-5" /> : <Star className="w-5 h-5" />}
                  </span>

                  <div className="flex-1">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className={`font-bold text-base sm:text-lg ${
                        ach.prize ? 'text-yellow-600 dark:text-yellow-400' : 'text-slate-800 dark:text-white'
                      }`}>
                        {ach.title}
                      </h4>
                      <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                        {ach.date}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {ach.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;

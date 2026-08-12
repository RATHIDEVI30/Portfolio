import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const interests = [
  "Operating Systems",
  "Database Management Systems",
  "UI/UX Design"
];

const education = [
  {
    institution: "Kongu Engineering College",
    degree: "B.E. Computer Science and Engineering",
    period: "Sept 2023 – Present",
    score: "8.66 CGPA (Up to 6th Semester)",
    location: "Erode, India"
  },
  {
    institution: "Bharathi Vidhyalaya Matric Higher Secondary School",
    degree: "Higher Secondary Certificate (HSC)",
    period: "June 2022 – Apr 2023",
    score: "95.3%",
    location: "Mulanur, India"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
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
            About Me
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-teal-400 mx-auto mt-2 origin-center rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Bio & Interests Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
              My Journey
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I am a Computer Science Engineering student with a strong academic foundation 
              and a passion for technology. My approach combines analytical problem-solving with a 
              focus on user experience, allowing me to build robust backend systems while keeping 
              interfaces intuitive and clean.
            </p>

            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              During my academic career, I have explored database systems, operating systems, and full-stack web 
              architectures. I thrive in collaborative environments, and I am always looking forward to applying 
              emerging technologies to real-world problems.
            </p>

            {/* Areas of Interest tags */}
            <div className="space-y-3 pt-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-violet-500 dark:text-violet-400">
                Core Interests
              </h4>
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-sm font-medium rounded-full border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-white/5 text-slate-700 dark:text-slate-300 shadow-sm transition-all duration-300 hover:border-teal-400/50 hover:bg-teal-500/5"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Timeline Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">
              Education
            </h3>

            {/* Vertical timeline */}
            <div className="relative pl-8 border-l-2 border-slate-200 dark:border-slate-800/80 space-y-12">
              {education.map((edu, idx) => (
                <div key={idx} className="relative">
                  
                  {/* Timeline point/icon */}
                  <span className="absolute -left-[45px] top-1 p-2 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-400 shadow-sm flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-violet-500 dark:text-teal-400" />
                  </span>

                  {/* Timeline Card */}
                  <div className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-white/5 shadow-md shadow-slate-100 dark:shadow-none hover:shadow-lg dark:hover:border-violet-500/20 hover:border-teal-400/20 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                        {edu.institution}
                      </h4>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 w-fit">
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-teal-500 dark:text-teal-400 mt-1">
                      {edu.degree}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-violet-500" />
                        <span>Score: <strong className="text-slate-800 dark:text-slate-200">{edu.score}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-teal-400" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;

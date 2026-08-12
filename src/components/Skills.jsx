import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Database, Cpu, Users } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code2 className="w-5 h-5 text-violet-400" />,
    skills: ["Java", "Python", "C"]
  },
  {
    title: "Web Technologies",
    icon: <Globe className="w-5 h-5 text-teal-400" />,
    skills: ["HTML", "CSS", "React.js"]
  },
  {
    title: "Database Systems",
    icon: <Database className="w-5 h-5 text-pink-400" />,
    skills: ["MongoDB", "SQL"]
  },
  {
    title: "Platforms & Tools",
    icon: <Cpu className="w-5 h-5 text-indigo-400" />,
    skills: ["Salesforce", "Figma", "VS Code"]
  },
  {
    title: "Soft Skills",
    icon: <Users className="w-5 h-5 text-amber-400" />,
    skills: ["Teamwork", "Time Management"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            My Skills
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="section-accent origin-center"
          />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass rounded-xl p-6 border border-slate-200/60 dark:border-slate-700/50 hover:border-violet-500/30 dark:hover:border-teal-500/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200/60 dark:border-slate-700/60">
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span
                    key={sIndex}
                    className="px-3 py-1.5 text-xs font-medium font-mono rounded-md bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { GithubIcon } from './Icons';

const projects = [
  {
    title: "Sago Factory Management System",
    period: "Featured • Production System",
    description: "An end-to-end production management platform for a sago factory business. It features farmer cassava sell requests, admin approval workflows, automated cassava-to-sago production conversions with cost tracking, role-based authentication, agent sales logs, and a real-time Chart.js analytics dashboard for visualization.",
    tags: ["Python (Flask)", "SQLite", "SQLAlchemy", "Bootstrap 5", "Chart.js"],
    github: "https://github.com/RATHIDEVI30/Factory-Management-System.git",
    image: "/projects/sago-factory.png",
    featured: true
  },
  {
    title: "Smart Book Hub",
    period: "Aug 2025 – Oct 2025",
    description: "A book recommendation system that delivers personalized book suggestions by analyzing user preferences, reading behavior, and rating patterns.",
    tags: ["React.js", "Node.js", "MongoDB", "Express"],
    demo: "https://book-recommendation-system-chi.vercel.app/",
    image: "/projects/smart-book-hub.jpg"
  },
  {
    title: "Routly",
    period: "Oct 2025 – Nov 2025",
    description: "A user-focused bus ticket reservation application supporting route search, seat selection, booking management, and a clear confirmation flow.",
    tags: ["React.js", "Python", "Flask", "MySQL"],
    github: "https://github.com/RATHIDEVI30/Bus-Ticket-Reservation.git",
    image: "/projects/routly.png"
  },
  {
    title: "Deep-Sea eDNA Explorer",
    period: "Dec 2025 – Feb 2026",
    description: "An AI-based system that analyzes raw deep-sea eDNA data to identify eukaryotic species and evaluate biodiversity patterns.",
    tags: ["HTML", "Python", "UMAP", "BLAST"],
    image: "/projects/deepsea-edna.png"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-transparent">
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
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-teal-400 mx-auto mt-2 origin-center rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className={`glass rounded-2xl p-6 sm:p-8 border border-slate-200/60 dark:border-slate-900/60 shadow-sm dark:shadow-none hover:shadow-lg dark:hover:border-violet-500/20 hover:border-teal-400/20 transition-all duration-300 group relative overflow-hidden ${
                project.featured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Featured top decorative gradient bar */}
              {project.featured && (
                <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-violet-500 via-purple-500 to-teal-400" />
              )}

              {/* Responsive container for split image-text or single column layout */}
              <div className={`flex flex-col ${project.featured ? 'lg:grid lg:grid-cols-12 lg:gap-8' : ''} justify-between h-full w-full`}>
                
                {/* Project Image */}
                {project.image && (
                  <div className={`relative rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800/80 bg-slate-100 shrink-0 ${
                    project.featured ? 'lg:col-span-5 aspect-video lg:aspect-auto lg:h-full min-h-[220px]' : 'aspect-video w-full mb-6'
                  }`}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Project Content */}
                <div className={`flex flex-col justify-between ${project.featured ? 'lg:col-span-7 mt-6 lg:mt-0' : 'flex-1'}`}>
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start md:items-center gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        {project.featured && (
                          <span className="p-1 rounded-md bg-yellow-500/10 text-yellow-500 flex items-center justify-center">
                            <Star className="w-4 h-4 fill-yellow-500" />
                          </span>
                        )}
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white group-hover:text-teal-500 dark:group-hover:text-teal-400 transition-colors duration-300">
                          {project.title}
                        </h3>
                      </div>
                      
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 w-fit font-mono shrink-0">
                        {project.period}
                      </span>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-xs font-medium font-mono rounded-lg bg-violet-500/5 dark:bg-violet-500/10 border border-violet-500/10 dark:border-violet-500/20 text-violet-600 dark:text-violet-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200/50 dark:border-slate-800">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full border border-slate-300 dark:border-slate-700 hover:border-violet-500 dark:hover:border-violet-500 text-slate-700 dark:text-slate-300 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          GitHub Code
                        </a>
                      )}

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-gradient-to-r from-violet-600 to-teal-500 hover:from-violet-500 hover:to-teal-400 text-white shadow-md shadow-violet-500/10 hover:shadow-violet-500/20 transition-all duration-300"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                      
                      {!project.github && !project.demo && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 italic flex items-center font-mono">
                          Internal Academic Project
                        </span>
                      )}
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;

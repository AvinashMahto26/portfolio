import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectsData = [
  {
    id: 1,
    title: "Student Fee Management System",
    category: "PHP",
    tech: ["PHP", "MySQL", "HTML", "CSS", "Bootstrap"],
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "System for student records management, fee collection, receipt generation, and printable reports with full CRUD operations.",
    github: "#",
    live: "#"
  },
  {
    id: 2,
    title: "Event Booking App",
    category: "PHP",
    tech: ["PHP", "MySQL", "Bootstrap"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Platform for event listings, user registration, booking system, and a comprehensive admin dashboard.",
    github: "#",
    live: "#"
  },
  {
    id: 3,
    title: "Resume Builder",
    category: "JavaScript",
    tech: ["PHP", "JavaScript", "MySQL"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Web application featuring dynamic templates, PDF export functionality, and a user-friendly interface for resume creation.",
    github: "#",
    live: "#"
  },
  {
    id: 4,
    title: "Real Estate Web App",
    category: "CodeIgniter",
    tech: ["CodeIgniter", "MySQL", "Bootstrap"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Real estate platform with property listings, advanced search and filters, user authentication, and admin management.",
    github: "#",
    live: "#"
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'PHP', 'CodeIgniter', 'JavaScript'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full mb-8"></div>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-inter text-sm font-medium transition-all duration-300 ${
                filter === cat 
                  ? 'bg-gradient-to-r from-teal-500 to-indigo-500 text-white shadow-lg scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="clay rounded-2xl overflow-hidden group flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a href={project.github} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-teal-500 transition-colors">
                      <FaGithub size={24} />
                    </a>
                    <a href={project.live} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-teal-500 transition-colors">
                      <FaExternalLinkAlt size={22} />
                    </a>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold font-outfit mb-2">{project.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 font-inter text-sm mb-4 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium bg-teal-500/10 text-teal-600 dark:text-teal-400 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

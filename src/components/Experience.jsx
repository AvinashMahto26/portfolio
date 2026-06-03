import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt } from 'react-icons/fa';

const experiences = [
  {
    title: "Full Stack PHP Developer",
    company: "Bira Ventures",
    duration: "December 2025 – Present",
    responsibilities: [
      "CodeIgniter development for robust business applications",
      "Full-stack web applications from conceptualization to deployment",
      "Database design and optimization (MySQL)",
      "Admin panels and CMS development",
      "API integration and third-party services",
      "Performance optimization for fast loading times"
    ]
  },
  {
    title: "PHP Developer Intern",
    company: "Pro Coding Hub",
    duration: "March 2025 – September 2025",
    responsibilities: [
      "Assisted in core PHP development projects",
      "Developed and maintained CRUD applications",
      "Managed databases and optimized SQL queries",
      "Collaborated on bug fixing and code maintenance",
      "Implemented client requirements into functional features"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900/50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            My <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-700 rounded-full"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-lightBg dark:border-darkBg bg-gradient-to-r from-teal-500 to-indigo-500 flex items-center justify-center z-10 mt-6 md:mt-0 shadow-lg">
                  <FaBriefcase className="text-white w-3 h-3" />
                </div>

                {/* Content */}
                <div className="md:w-1/2 pl-12 md:pl-0">
                  <div className={`clay p-6 md:p-8 ${index % 2 === 0 ? 'md:ml-12' : 'md:mr-12'}`}>
                    <h3 className="text-xl md:text-2xl font-bold font-outfit mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-primary font-medium mb-3">
                      <span>{exp.company}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4 font-inter">
                      <FaCalendarAlt /> {exp.duration}
                    </div>

                    <ul className="space-y-2">
                      {exp.responsibilities.map((task, i) => (
                        <li key={i} className="text-slate-600 dark:text-slate-300 font-inter text-sm flex items-start gap-2">
                          <span className="text-teal-500 mt-1">▹</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

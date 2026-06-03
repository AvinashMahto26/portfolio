import React from 'react';
import { motion } from 'framer-motion';

const skillsData = {
  Frontend: [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Bootstrap', level: 90 },
    { name: 'React.js', level: 80 },
  ],
  Backend: [
    { name: 'PHP', level: 90 },
    { name: 'CodeIgniter', level: 85 },
    { name: 'Laravel', level: 80 },
    { name: 'Express.js', level: 60 },
  ],
  Database: [
    { name: 'MySQL', level: 90 },
    { name: 'SQL', level: 85 },
  ],
  Tools: [
    { name: 'Git & GitHub', level: 85 },
    { name: 'VS Code', level: 95 },
    { name: 'XAMPP', level: 95 },
  ]
};

const SkillBar = ({ name, level, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    className="mb-4"
  >
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium font-inter text-slate-700 dark:text-slate-300">{name}</span>
      <span className="text-sm font-medium font-inter text-teal-500">{level}%</span>
    </div>
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 + (index * 0.1) }}
        className="bg-gradient-to-r from-teal-500 to-indigo-500 h-2.5 rounded-full"
      ></motion.div>
    </div>
  </motion.div>
);

const Skills = () => {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {Object.entries(skillsData).map(([category, skills], catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              className="clay p-8"
            >
              <h3 className="text-2xl font-bold font-outfit mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-3">
                <span className="w-2 h-8 bg-teal-500 rounded-full"></span>
                {category}
              </h3>
              <div className="space-y-2">
                {skills.map((skill, index) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} index={index} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

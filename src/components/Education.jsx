import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  {
    degree: "Full Stack Web Development",
    institution: "Udemy & Pro Coding Hub",
    score: "Completed",
    year: "2021 – Present"
  },
  {
    degree: "Graduation in English Honours",
    institution: "Markham College of Commerce",
    score: "CGPA: 6.1",
    year: "2021"
  },
  {
    degree: "Diploma in Computer Science",
    institution: "Alpha Institute of Computer Education",
    score: "Percentage: 79%",
    year: "2020"
  },
  {
    degree: "I.Sc (Intermediate in Science)",
    institution: "Radha Govind Inter College",
    score: "Percentage: 63.5%",
    year: "2017"
  },
  {
    degree: "Matriculation",
    institution: "Radha Govind Sr. Sec. Public School",
    score: "CGPA: 9.6",
    year: "2015"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="clay p-8 relative overflow-hidden group"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-teal-500/10 rounded-full group-hover:scale-150 transition-transform duration-500 ease-out z-0"></div>
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-indigo-500 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg">
                  <FaGraduationCap size={24} />
                </div>
                
                <h3 className="text-xl font-bold font-outfit mb-2">{edu.degree}</h3>
                <p className="text-primary font-medium text-sm mb-4">{edu.institution}</p>
                
                <div className="flex justify-between items-center text-sm font-inter text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                  <span>{edu.score}</span>
                  <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">{edu.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

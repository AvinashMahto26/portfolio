import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden">
      {/* Background decoration elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-40 w-56 h-56 bg-purple-500/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-teal-600 dark:text-teal-400 mb-2">
            👋 Hello, I am Avinash Kumar Mahto
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-outfit font-extrabold leading-tight">
            Building <span className="text-gradient">Fast, Scalable</span> <br/>
            & User-Friendly <br/>
            Web Applications
          </h1>

          <div className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 font-medium h-16">
            <TypeAnimation
              sequence={[
                'Full Stack PHP Developer',
                2000,
                'React & JavaScript Enthusiast',
                2000,
                'CodeIgniter & Laravel Expert',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-primary"
            />
          </div>

          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-lg">
            Full Stack Developer specializing in PHP, CodeIgniter, Laravel, MySQL, JavaScript, and modern web technologies.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects" 
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-500 text-white font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              View Projects
            </a>
            <a 
              href="/resume.pdf" 
              download
              className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary font-semibold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
            >
              <FaDownload /> Resume
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 rounded-xl clay text-primary font-semibold flex items-center gap-2 hover:scale-105 transition-all duration-300"
            >
              <FaEnvelope /> Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 pt-6 text-slate-500 dark:text-slate-400">
            <a href="https://github.com/mahtotech" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-2xl"><FaGithub /></a>
            <a href="https://linkedin.com/in/avinashkumarmahto" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-2xl"><FaLinkedin /></a>
          </div>
        </motion.div>

        {/* Image/Illustration Placeholder */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative hidden lg:flex justify-center items-center"
        >
          <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-tr from-teal-400/20 to-indigo-500/20 rounded-full flex items-center justify-center p-8 clay relative">
            <div className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
            <img 
              src="https://raw.githubusercontent.com/abhisheknaiidu/abhisheknaiidu/master/code.gif" 
              alt="Developer Illustration" 
              className="w-full h-full object-cover rounded-full z-10 p-2"
            />
          </div>
          
          {/* Floating badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute top-10 right-10 glass px-4 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
          >
            <span className="w-3 h-3 rounded-full bg-blue-500"></span> PHP Dev
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute bottom-20 -left-10 glass px-4 py-2 rounded-xl flex items-center gap-2 font-semibold text-sm"
          >
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span> React.js
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;

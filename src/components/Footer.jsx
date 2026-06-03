import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-100 dark:bg-slate-900 py-8 border-t border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h3 className="text-xl font-outfit font-bold text-gradient mb-2">Avinash Kumar Mahto</h3>
          <p className="text-sm font-inter text-slate-500 dark:text-slate-400">
            Full Stack Web Developer
          </p>
        </div>

        <div className="flex space-x-6 mb-4 md:mb-0">
          <a href="https://github.com/mahtotech" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/avinashkumarmahto" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary transition-colors">
            <FaLinkedin size={20} />
          </a>
          {/* Add more socials if needed */}
        </div>

        <div className="text-sm font-inter text-slate-500 dark:text-slate-400 text-center md:text-right">
          &copy; {currentYear} All rights reserved. <br/> Built with React & Tailwind.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

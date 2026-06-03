import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const reasons = [
  "Practical Industry Experience",
  "Real Client Projects",
  "Full Stack Development Skills",
  "Strong PHP & MySQL Knowledge",
  "Problem Solving Ability",
  "Continuous Learning Mindset",
  "Scalable Architecture Design",
  "Responsive Mobile-First UI"
];

const WhyHireMe = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-6">
              Why <span className="text-teal-400">Hire Me?</span>
            </h2>
            <p className="text-slate-300 font-inter text-lg mb-8 max-w-lg">
              I bring a unique blend of creative problem-solving and technical expertise. My focus is on delivering robust, scalable, and user-friendly solutions that drive business value.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-3 text-slate-200"
                >
                  <FaCheckCircle className="text-teal-400 shrink-0" />
                  <span className="font-inter font-medium">{reason}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex justify-center"
          >
            <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold font-outfit text-teal-400 mb-2">100%</div>
                <div className="text-slate-300 font-medium">Commitment to Quality</div>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 mb-8">
                <div className="bg-gradient-to-r from-teal-400 to-indigo-400 h-2 rounded-full w-full"></div>
              </div>
              <p className="text-center text-sm text-slate-300 italic">
                "Code is like humor. When you have to explain it, it's bad."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;

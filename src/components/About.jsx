import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image/Visual Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden clay">
              <img 
                src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Workspace" 
                className="w-full h-full object-cover opacity-80 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold font-outfit mb-1">Avinash K. Mahto</h3>
                  <p className="text-slate-300 font-inter text-sm">Passionate Web Developer</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full mb-8"></div>
            
            <div className="space-y-6 text-slate-600 dark:text-slate-400 font-inter text-lg leading-relaxed">
              <p>
                I am a Full Stack Web Developer passionate about building modern, responsive, and efficient web applications. I have practical experience developing management systems, booking platforms, resume builders, and real estate applications using PHP, CodeIgniter, Laravel, MySQL, JavaScript, Bootstrap, and React.
              </p>
              <p>
                I enjoy learning new technologies and solving real-world business problems through software. My goal is to create scalable architecture and intuitive user experiences that leave a lasting impact.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: 'Experience', value: '2+ Yrs' },
                { title: 'Projects', value: '10+' },
                { title: 'Clients', value: 'Worldwide' },
                { title: 'Dedication', value: '100%' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <h4 className="text-3xl font-bold font-outfit text-teal-500 mb-1">{stat.value}</h4>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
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

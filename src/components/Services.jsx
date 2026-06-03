import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaMobileAlt } from 'react-icons/fa';

const services = [
  {
    icon: <FaCode size={30} />,
    title: "Full Stack Web Development",
    description: "End-to-end web application development using React, PHP, and modern technologies."
  },
  {
    icon: <FaServer size={30} />,
    title: "PHP Application Development",
    description: "Robust backend systems utilizing core PHP and advanced architectural patterns."
  },
  {
    icon: <FaCode size={30} />,
    title: "CodeIgniter & Laravel",
    description: "Specialized MVC framework development for scalable and secure business applications."
  },
  {
    icon: <FaDatabase size={30} />,
    title: "Database Design",
    description: "Optimized MySQL database architecture, schema design, and complex query optimization."
  },
  {
    icon: <FaMobileAlt size={30} />,
    title: "Website Maintenance",
    description: "Ongoing support, bug fixing, and performance optimization for existing platforms."
  },
  {
    icon: <FaServer size={30} />,
    title: "Admin Panel Development",
    description: "Custom dashboards and CMS solutions for managing your business operations."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            My <span className="text-gradient">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="clay p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-teal-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold font-outfit mb-3">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 font-inter text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

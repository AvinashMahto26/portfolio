import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(false);

    // Placeholder credentials, to be replaced by actual ones
    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY')
      .then((result) => {
          setLoading(false);
          setSuccess(true);
          formRef.current.reset();
      }, (error) => {
          setLoading(false);
          setError(true);
      });
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-outfit font-bold mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold font-outfit mb-6">Contact Information</h3>
            <p className="text-slate-500 dark:text-slate-400 font-inter mb-8">
              Feel free to reach out to me for any inquiries, project discussions, or just to say hi! I'm always open to discussing new projects and opportunities.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-500 shrink-0">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="font-bold font-outfit text-lg">Email</h4>
                  <a href="mailto:mahtotech23@gmail.com" className="text-slate-500 dark:text-slate-400 hover:text-teal-500 transition-colors">
                    mahtotech23@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-500 shrink-0">
                  <FaPhoneAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold font-outfit text-lg">Phone</h4>
                  <a href="tel:+918340733401" className="text-slate-500 dark:text-slate-400 hover:text-teal-500 transition-colors">
                    +91 8340733401
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-500 shrink-0">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-bold font-outfit text-lg">Location</h4>
                  <p className="text-slate-500 dark:text-slate-400">
                    Ramgarh, Jharkhand, India
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex gap-4">
              <a href="https://linkedin.com/in/avinashkumarmahto" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all">
                <FaLinkedin size={18} />
              </a>
              <a href="https://github.com/mahtotech" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all">
                <FaGithub size={18} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="clay p-8">
              <h3 className="text-2xl font-bold font-outfit mb-6">Send Me a Message</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name</label>
                  <input 
                    type="text" 
                    name="user_name" 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-teal-500 outline-none transition-all dark:text-white"
                    placeholder="Your Name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                  <input 
                    type="email" 
                    name="user_email" 
                    required 
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-teal-500 outline-none transition-all dark:text-white"
                    placeholder="Your Email"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Message</label>
                  <textarea 
                    name="message" 
                    required 
                    rows="4" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-teal-500 outline-none transition-all resize-none dark:text-white"
                    placeholder="Your Message..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-500 text-white font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-70 disabled:hover:scale-100"
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
                
                {success && <p className="text-green-500 text-sm mt-2 text-center">Message sent successfully!</p>}
                {error && <p className="text-red-500 text-sm mt-2 text-center">Failed to send message. Please try again later.</p>}
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

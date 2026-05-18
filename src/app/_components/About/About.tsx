"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, GraduationCap, Briefcase, Award } from "lucide-react";

const About = () => {
  const skills = ["React.js", "Next.js 14", "TypeScript", "Tailwind CSS", "Redux Toolkit", "App Router"];

  return (
    <section id="about" className="py-24 bg-[#030712] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Main Bio - واخد مساحة أكبر */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-2 bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/[0.07] transition-all"
          >
            <Code2 className="text-blue-500 mb-6" size={32} />
            <h3 className="text-2xl font-bold text-white mb-4">Frontend-Focused Developer</h3>
            <p className="text-gray-400 leading-relaxed text-lg">
              I am a 3rd-year Computer Science student with a passion for crafting high-performance, 
              visually stunning web applications. My expertise lies in building modern UIs using 
              <span className="text-white font-medium"> Next.js 14</span> and 
              <span className="text-white font-medium"> TypeScript</span>. 
              I love turning complex problems into simple, beautiful, and intuitive designs.
            </p>
          </motion.div>

          {/* Card 2: Education & Training */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10 p-8 rounded-3xl"
          >
            <GraduationCap className="text-blue-500 mb-6" size={32} />
            <h3 className="text-xl font-bold text-white mb-4">Education</h3>
            <div className="space-y-4">
              <div>
                <p className="text-white font-medium text-sm">ITI Full-Stack MERN Track</p>
                <p className="text-gray-500 text-xs">Currently Enrolled (Final Stages)</p>
              </div>
              <div className="w-full bg-white/10 h-[1px]" />
              <div>
                <p className="text-white font-medium text-sm">Front-End Diploma - Route</p>
                <p className="text-gray-500 text-xs">Certified Graduate</p>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Skills / Tech Stack */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl"
          >
            <Briefcase className="text-blue-500 mb-6" size={32} />
            <h3 className="text-xl font-bold text-white mb-6">Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Projects Context */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-white/5 border border-white/10 p-8 rounded-3xl flex items-center justify-between"
          >
            <div>
               <Award className="text-blue-500 mb-4" size={32} />
               <h3 className="text-xl font-bold text-white">Delivering Real-World Impact</h3>
               <p className="text-gray-400 mt-2">From full-scale E-commerce apps to complex Recipe APIs.</p>
            </div>
            <div className="text-right hidden sm:block">
               <p className="text-4xl font-black text-blue-500">3+</p>
               <p className="text-gray-500 text-sm">Major Projects</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
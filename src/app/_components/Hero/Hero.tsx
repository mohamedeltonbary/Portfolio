"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";

// SVGs للأيقونات
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 7l10 10M17 7v10H7" />
  </svg>
);

const Hero = () => {
  // تفعيل تأثير الكتابة التلقائية المتبدلة للمهارات
  const [text] = useTypewriter({
    words: [
      "Frontend Engineer",
      "Next.js Developer",
      "MERN Stack Specialist",
      "UI/UX Enthusiast",
    ],
    loop: true,
    delaySpeed: 2000,
    typeSpeed: 70,
    deleteSpeed: 50,
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-[#030712]"
    >
      {/* شبكة خلفية مع توهج احترافي (Grid Background) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[150px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[130px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-blue-500 font-mono mb-4 text-sm md:text-base tracking-widest uppercase"
          >
            🚀 Available for Freelance & Full-time Roles
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-none"
          >
            Mohamed <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
              Eltonbary
            </span>
          </motion.h1>

          {/* سطر الكتابة التفاعلية */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl font-semibold text-gray-300 mb-6 h-8"
          >
            A passionate <span className="text-blue-400">{text}</span>
            <Cursor cursorColor="#3b82f6" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-gray-400 text-base md:text-lg max-w-lg mb-8 leading-relaxed"
          >
            Specializing in building high-performance, responsive digital
            experiences using{" "}
            <span className="text-white font-medium">Next.js 14</span>,{" "}
            <span className="text-white font-medium">TypeScript</span>, and the{" "}
            <span className="text-white font-medium">MERN Stack</span>. Focused
            on clean code structures and interactive micro-interactions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-5 items-center"
          >
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-[1.03] active:scale-95 shadow-lg shadow-blue-600/20"
            >
              View Projects <ArrowIcon />
            </a>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/mohamedeltonbary"
                target="_blank"
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all transform hover:-translate-y-1"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <GithubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/mohamed-eltonbary/"
                target="_blank"
                className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-400 hover:text-white transition-all transform hover:-translate-y-1"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Floating Image with Dynamic Tech Tag */}
        {/* Right Side: Creative Drop-In & Floating Image */}
        <motion.div
          initial={{ opacity: 0, y: -800, scale: 0.3 }} // هتبدأ من فوق خالص بره الشاشة وصغيرة
          animate={{ opacity: 1, y: 0, scale: 1 }} // هتنزل لمكانها الطبيعي بالحجم الكامل
          transition={{
            type: "spring", // نوع الحركة مرن زي السوستة
            stiffness: 90, // قوة شد الحبل (كل ما زاد كل ما بقت أسرع)
            damping: 12, // درجة الارتداد (الـ Bounce) عشان تتهز بشكل شيك ومريح للعين
            duration: 1.5,
            delay: 0.4, // مأخرينها تكة صغيرة عشان تظهر بعد ما نص الترحيب يفرش
          }}
          className="relative flex justify-center items-center"
        >
          {/* حلقة التوهج الدائرية خلف الصورة */}
          <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-blue-500/20 rounded-full blur-[80px] animate-pulse" />

          {/* هنا بقا تأثير العوم اللانهائي بيشتغل تلقائي بعد ما الـ Drop-in يخلص */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.8, // هيبدأ العوم بعد ما الصورة تستقر تماماً من النزلة الأولى
            }}
            className="relative w-[280px] h-[280px] md:w-[460px] md:h-[460px]"
          >
            <div className="relative w-full h-full overflow-hidden drop-shadow-[0_0_35px_rgba(59,130,246,0.3)]">
              <Image
                src="/photohero3.png"
                alt="Mohamed Eltonbary"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* بطاقة تفاعلية عائمة تظهر المهارة الأساسية بجانب الصورة */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2, type: "spring" }} // بتفتح بـ Pop شيك بعد استقرار الصورة
              className="absolute -bottom-2 -right-2 md:bottom-6 md:right-4 bg-[#0b1329]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 shadow-2xl hidden sm:flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
              <span className="text-sm font-bold text-white tracking-wide">
                Next.js 14 & MERN
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

  "use client";

  import React, { useState } from "react";
  import { motion, AnimatePresence, Variants } from "framer-motion";
  import Image from "next/image";

  // --- 1. الأيقونات (Inline SVGs) ---
  const GithubIcon = () => (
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
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
  const ExternalIcon = () => (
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
  const ProjectIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
  const CertificateIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );

  // --- 2. البيانات ---
  const projects = [
    {
      title: "E-Commerce App",
      tech: ["Next.js", "TypeScript", "Redux"],
      link: "https://moo-ecommerce.vercel.app",
      github: "https://github.com/mohamedeltonbary",
      image: "/img1 (1).png",
    },
    {
      title: "Meal Recipes App",
      tech: ["React", "API", "Tailwind"],
      link: "https://react-meal-db-lqkv.vercel.app",
      github: "https://github.com/mohamedeltonbary",
      image: "/img1 (2).png",
    },
    {
      title: "Movies App",
      tech: ["JavaScript", "HTML & CSS"],
      link: "https://mohamedeltonbary.github.io/movies-app/",
      github: "https://github.com/mohamedeltonbary",
      image: "/img1 (3).png",
    },
    {
      title: "Game-Over",
      tech: ["JavaScript", "HTML & CSS"],
      link: "https://mohamedeltonbary.github.io/Game-Over/",
      github: "https://github.com/mohamedeltonbary",
      image: "/img 4.png",
    },
    {
      title: "StartFramework",
      tech: ["React", "Bootstrap"],
      link: "https://mohamedeltonbary.github.io/StartFramework/",
      github: "https://github.com/mohamedeltonbary",
      image: "/img 5.png",
    },
    {
      title: "Recipes",
      tech: ["React", "Bootstrap"],
      link: "https://recipes-chi-virid.vercel.app",
      github: "https://github.com/mohamedeltonbary",
      image: "/img 6.png",
    },
  ];

  const credentials = [
    { title: "Front-End Diploma", issuer: "Route Academy", date: "Completed" },
    { title: "Full-Stack MERN", issuer: "ITI", date: "In Progress" },
  ];

  // --- 3. متغيرات الأنيميشن (خارج الكومبوننت لمنع التحذير وتحسين الأداء) ---
  const cardVariants: Variants = {
    offscreen: { y: 40, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", bounce: 0.3, duration: 0.8 },
    },
  };

  // --- 4. الكومبوننت الرئيسي ---
  const Showcase = () => {
    const [activeTab, setActiveTab] = useState("projects");

    return (
      <section id="showcase" className="py-20 bg-[#030712] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          {/* التابات */}
          <div className="flex justify-center mb-12 sm:mb-16">
            <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md w-fit mx-auto items-center sm:inline-flex">
              {[
                { id: "projects", label: "Projects", icon: <ProjectIcon /> },
                {
                  id: "certificates",
                  label: "Credentials",
                  icon: <CertificateIcon />,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-1 sm:flex-none px-6 sm:px-8 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "text-white"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-blue-600 rounded-xl -z-10"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "projects" ? (
              <motion.div
                key="projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                {projects.map((p, i) => (
                  <motion.div
                    key={i}
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={cardVariants}
                    className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden group hover:border-blue-500/30 transition-all p-4 sm:p-6"
                  >
                    <div className="h-44 relative rounded-2xl mb-6 overflow-hidden bg-gray-900">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        priority={i < 2}
                        //انا عامل حته ال size دى عشان الموقع يكون خفيف
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
                      />
                      <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 z-10">
                        <a
                          href={p.github}
                          target="_blank"
                          className="p-3 bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md border border-white/10"
                        >
                          <GithubIcon />
                        </a>
                        <a
                          href={p.link}
                          target="_blank"
                          className="p-3 bg-blue-600 rounded-full hover:bg-blue-700 text-white shadow-lg"
                        >
                          <ExternalIcon />
                        </a>
                      </div>
                    </div>
                    <h3 className="text-white font-bold text-lg sm:text-xl mb-3">
                      {p.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md border border-blue-500/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="certs"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-2xl mx-auto space-y-4"
              >
                {credentials.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 bg-white/5 border border-white/10 p-5 sm:p-6 rounded-[1.5rem] hover:bg-white/[0.08] transition-all"
                  >
                    <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500">
                      <CertificateIcon />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{c.title}</h3>
                      <p className="text-gray-400 text-sm">{c.issuer}</p>
                      <p className="text-blue-500 text-xs mt-1 font-mono uppercase">
                        {c.date}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    );
  };

  export default Showcase;

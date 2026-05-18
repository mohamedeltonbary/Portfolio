"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Skill {
  name: string;
  icon: string;
}

const row1: Skill[] = [
  { name: "Next.js", icon: "/skills/download (1).png" },
  { name: "HTML5", icon: "/skills/download (1).png" },
  { name: "React", icon: "/skills/download (2).png" },
  { name: "CSS3", icon: "/skills/download (3).png" },
  { name: "TypeScript", icon: "/skills/download (4).png" },
  { name: "JavaScript", icon: "/skills/download.png" },
];

const row2: Skill[] = [
  { name: "Tailwind", icon: "/skills/download (5).png" },
  { name: "Postman", icon: "/skills/download (6).png" },
  { name: "GitHub", icon: "/skills/download (7).png" },
  { name: "MongoDB", icon: "/skills/download (8).png" },
  { name: "Bootstrap", icon: "/skills/download.png" },
];

interface MarqueeProps {
  items: Skill[];
  direction: "left" | "right";
}

const MarqueeRow: React.FC<MarqueeProps> = ({ items, direction }) => {
  return (
    <div className="flex overflow-hidden select-none">
      <motion.div
        className="flex flex-nowrap gap-6 py-2 items-center"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30,
        }}
      >
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-3 rounded-2xl transition-all duration-300 group hover:border-blue-500/40 hover:bg-white/10"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8">
              <Image
                src={item.icon}
                alt={item.name}
                fill
                sizes="32px"
                className="object-contain"
              />
            </div>
            {/* النص هنا خليته أبيض علطول */}
            <span className="text-white font-semibold text-sm sm:text-base">
              {item.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-[#030712] flex flex-col gap-6">
      <div className="text-center mb-6">
        <h2 className="text-white text-2xl sm:text-3xl font-bold mb-2">
          My Tech Stack
        </h2>
        <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />
      </div>
    </section>
  );
};

export default SkillsSection;

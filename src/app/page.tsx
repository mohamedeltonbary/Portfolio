"use client"; // لازم نكتب دي فوق عشان نستخدم الـ useState والأنيميشن

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Hero from "./_components/Hero/Hero";
import About from "./_components/About/About";
import Showcase from "./_components/Showcase/Showcase";
import SkillsSection from "./_components/SkillsMarquee/SkillsMarquee";
import ContactSection from "./_components/Contact/Contact";
import Preloader from "./_components/Preloader/Preloader";

export default function Home() {
  // حالة بتحدد هل الموقع لسه بيحمل ولا خلص
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* الـ AnimatePresence هي المسؤولة عن تشغيل أنيميشن الـ Exit لما الـ Preloader يختفي */}
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* باقي أقسام الموقع بتظهر وتشتغل عادي أول ما التحميل يخلص */}
      {!isLoading && (
        <main className="bg-[#030712] min-h-screen">
          <Hero />
          <About />
          <SkillsSection />
          <Showcase />
          <ContactSection />
        </main>
      )}
    </>
  );
}

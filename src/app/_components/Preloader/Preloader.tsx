"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [step, setStep] = useState<"welcome" | "loading">("welcome");
  const [progress, setProgress] = useState(0);

  // الخطوة الأولى: الترحيب يظهر لمدة ثانيتين ثم يختفي
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep("loading");
    }, 2000); // وقت ظهور كلمة الترحيب (ثانيتين)
    return () => clearTimeout(timer);
  }, []);

  // الخطوة الثانية: العداد يبدأ يعد أول ما الـ step تتحول لـ loading
  useEffect(() => {
    if (step !== "loading") return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400); // استراحة خفيفة بعد الـ 100%
          return 100;
        }
        return prev + 1;
      });
    }, 20); // سرعة عداد الـ Loading

    return () => clearInterval(interval);
  }, [step, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#fbfbe3] z-[9999] flex items-center justify-center text-[#030712]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* هنا كبرنا الـ Container وخليناه يفرش براحته عشان الكلام ميتكسرش */}
      <div className="flex flex-col items-center w-full max-w-2xl px-4 text-center">
        <AnimatePresence mode="wait">
          
          {/* المرحلة 1: نص الترحيب */}
          {step === "welcome" && (
            <motion.h1
              key="welcome-text"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight"
            >
              Hello, welcome to Mohamed Eltonbary&apos;s Portfolio!
            </motion.h1>
          )}

          {/* المرحلة 2: الراجل والعداد وخط التحميل */}
          {step === "loading" && (
            <motion.div
              key="loading-ui"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center w-full"
            >
              {/* صورة الراجل بيتحرك */}
              <div className="relative w-28 h-28 mb-4">
                <Image
                  src="/walking.gif" // ملف الـ gif بتاعك
                  alt="Loading..."
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* النسبة المئوية */}
              <span className="text-base font-bold tracking-widest mb-4">
                {progress}%
              </span>

              {/* خط التحميل السفلي */}
              <div className="w-56 h-[1.5px] bg-[#030712]/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-[#030712]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Preloader;
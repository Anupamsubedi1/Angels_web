"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";

const heroSlides = [
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.jpg",
];

const phrases = ["Curiosity Grows.", "Excellence Thrives.", "Futures Begin."];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedPhrase, setTypedPhrase] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedPhrase === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 1100);
    } else if (isDeleting && typedPhrase.length === 0) {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, 0);
    } else {
      const nextLength = typedPhrase.length + (isDeleting ? -1 : 1);
      const nextText = currentPhrase.slice(0, nextLength);
      timer = setTimeout(() => setTypedPhrase(nextText), isDeleting ? 55 : 95);
    }

    return () => clearTimeout(timer);
  }, [typedPhrase, isDeleting, phraseIndex]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-white">
      <AnimatePresence>
        <motion.div
          key={heroSlides[index]}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroSlides[index]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 page-container min-h-screen pt-[176px] md:pt-[196px] pb-12 md:pb-16 flex items-end justify-center">
        <div className="w-full max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="p-2 md:p-4 text-center">
            <h1 className="text-[20px] sm:text-[28px] md:text-[36px] font-black leading-tight mx-auto whitespace-nowrap overflow-hidden text-ellipsis">
              <span className="text-white mr-1">Where</span>
              <span className="text-[#0C2C47] bg-[#97D3CD] px-2.5 py-0.5 rounded-md">{typedPhrase}</span>
              <span className="ml-1 inline-block h-[1em] w-[2px] align-[-0.1em] bg-yellow animate-pulse" aria-hidden="true" />
            </h1>
            <p className="text-white text-[0.98rem] md:text-lg leading-relaxed mt-4 max-w-[62ch] mx-auto">
              Early education built to inspire curiosity, confidence, and leadership in a modern learning environment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center">
              <Button href="/contact-us" className="bg-aqua text-navy hover:bg-[#97D3CD] hover:text-navy text-[14px] px-5 py-3 md:px-6 md:py-3.5">Admission Now</Button>
              <Button href="/service" variant="secondary" className="bg-white text-black border-white/60 hover:bg-[#97D3CD] hover:text-navy hover:border-[#97D3CD] text-[14px] px-5 py-3 md:px-6 md:py-3.5">Explore Programs</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

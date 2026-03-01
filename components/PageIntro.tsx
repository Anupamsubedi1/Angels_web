"use client";

import { motion } from "framer-motion";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export default function PageIntro({ eyebrow, title, description, imageUrl }: PageIntroProps) {
  const hasImage = Boolean(imageUrl);

  return (
    <section className={`relative overflow-hidden ${hasImage ? "pt-[168px] md:pt-[190px] pb-16 md:pb-20 min-h-[52vh]" : "section"}`}>
      {hasImage && (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}
      <div className={`absolute inset-0 ${hasImage ? "bg-navy/72" : "bg-mint"}`} />

      <div className="relative page-container">
        <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`section-head mb-0 ${hasImage ? "py-2" : "py-10 md:py-14"}`}>
          {hasImage ? (
            <>
              <span className="inline-flex items-center gap-2 rounded-full bg-aqua px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-navy">
                {eyebrow}
              </span>
              <h1 className="mt-4 text-white text-[clamp(2rem,4.2vw,3.4rem)] font-black leading-[1.12] tracking-[-0.02em]">
                {title}
              </h1>
              <p className="mx-auto mt-4 max-w-[760px] text-white/90 text-[1.02rem] md:text-[1.08rem] leading-relaxed">
                {description}
              </p>
            </>
          ) : (
            <>
              <span className="section-label">{eyebrow}</span>
              <h1 className="section-title">{title}</h1>
              <p className="section-subtitle">{description}</p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

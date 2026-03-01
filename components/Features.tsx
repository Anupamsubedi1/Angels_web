"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Digital Learning Tools",
    description:
      "Interactive boards, guided e-learning, and modern assessments designed for stronger outcomes.",
  },
  {
    title: "Innovation in Learning",
    description:
      "Project-based curriculum, STEM activities, and creativity-led classrooms for deeper understanding.",
  },
  {
    title: "Safe & Smart School",
    description:
      "Secure infrastructure, child-first protocols, and smart classrooms across the entire school.",
  },
];

export default function Features() {
  return (
    <section className="relative pt-10 md:pt-14 pb-14 md:pb-20 bg-white">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Feature</span>
          <h2 className="section-title">Why Families Choose Our School</h2>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-5"
        >
          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={
                index === 0
                  ? { opacity: 0, x: -90 }
                  : index === 1
                    ? { opacity: 0, y: 90 }
                    : { opacity: 0, x: 90 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <article className="group rounded-2xl p-6 md:p-7 bg-navy text-white hover:bg-aqua hover:text-navy hover:-translate-y-1 transition-all duration-300 shadow-[0_14px_30px_rgba(12,44,71,0.23)]">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 rounded-xl border border-white/25 bg-white/10 group-hover:border-navy/25 group-hover:bg-white/70 flex items-center justify-center transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight mb-2">{item.title}</h3>
                    <p className="text-white/75 group-hover:text-navy/80 text-[15px] leading-relaxed transition-colors duration-300">{item.description}</p>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

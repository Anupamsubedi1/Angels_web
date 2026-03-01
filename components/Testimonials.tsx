"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section ref={sectionRef} className="section bg-mint">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Parents Appreciate Most</h2>
          <p className="section-subtitle">Families trust us for the care, discipline, and academic growth we deliver consistently.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              exit={{ opacity: 0, y: -18 }}
            >
              <article className="card p-8 md:p-10">
              <div className="flex items-center gap-4 mb-5">
                <img src={current.image} alt={current.name} className="w-14 h-14 rounded-full object-cover border-2 border-aqua" />
                <div>
                  <p className="text-navy font-bold leading-tight">{current.name}</p>
                  <p className="text-muted text-sm">{current.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-5">
                {Array.from({ length: current.rating }).map((_, index) => (
                  <svg key={index} className="w-5 h-5 text-yellow" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-navy font-semibold leading-relaxed mb-6">“{current.quote}”</blockquote>
              </article>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-2.5 mt-7">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-navy" : "w-2.5 bg-navy/25"}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

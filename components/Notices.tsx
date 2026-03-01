"use client";

import { motion, type Transition } from "framer-motion";
import { notices } from "@/data/notices";

const floatVariants: { y: number[]; transition: Transition }[] = [
  { y: [0, -8, 0, 6, 0], transition: { duration: 10, ease: "easeInOut" as const, repeat: Infinity } },
  { y: [0, 6, 0, -8, 0], transition: { duration: 10, ease: "easeInOut" as const, repeat: Infinity, delay: 0.8 } },
  { y: [0, -6, 0, 8, 0], transition: { duration: 10, ease: "easeInOut" as const, repeat: Infinity, delay: 1.6 } },
  { y: [0, 8, 0, -6, 0], transition: { duration: 10, ease: "easeInOut" as const, repeat: Infinity, delay: 2.4 } },
];

export default function Notices() {
  return (
    <section className="section bg-white">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Notices</span>
          <h2 className="section-title">Latest School Updates</h2>
          <p className="section-subtitle">Stay informed about events, examinations, holidays, and important academic announcements.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {notices.slice(0, 4).map((notice, idx) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.div
                animate={floatVariants[idx % floatVariants.length]}
              >
                <article className="card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] font-semibold text-muted">{notice.date}</span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-aqua/45 text-navy uppercase tracking-wide">{notice.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-navy leading-snug mb-2">{notice.title}</h3>
                  <p className="text-muted text-[15px] leading-relaxed">{notice.description}</p>
                </article>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

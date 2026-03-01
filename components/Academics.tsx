"use client";

import { motion } from "framer-motion";
import { academicPrograms } from "@/data/academics";

export default function Academics() {
  return (
    <section className="section bg-white">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Academics</span>
          <h2 className="section-title">Structured Programs for Every Stage</h2>
          <p className="section-subtitle">
            From early years to secondary classes, our programs are designed for clarity, growth, and measurable progress.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {academicPrograms.map((program) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <article className="card bg-white p-6">
                <div className="w-12 h-12 rounded-xl bg-aqua/35 text-2xl flex items-center justify-center mb-4">{program.icon}</div>
                <h3 className="text-xl font-bold text-navy mb-1">{program.title}</h3>
                <p className="text-[13px] font-bold text-green uppercase tracking-wide mb-3">{program.grades}</p>
                <p className="text-muted text-[15px] leading-relaxed mb-4">{program.description}</p>
                <ul className="space-y-2">
                  {program.highlights.map((item) => (
                    <li key={item} className="text-[14px] text-muted flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const facilities = [
  { title: "Library", description: "Rich physical and digital collections for research, reading, and critical thinking.", icon: "📚" },
  { title: "Computer Labs", description: "Modern systems and guided digital literacy programs for all grade levels.", icon: "💻" },
  { title: "Science Labs", description: "Hands-on Physics, Chemistry, and Biology experiences for practical understanding.", icon: "🧪" },
  { title: "Sports Complex", description: "Playgrounds and structured sports coaching for teamwork and discipline.", icon: "🏅" },
  { title: "Transportation", description: "Safe and monitored routes with trained staff and route-wise supervision.", icon: "🚌" },
  { title: "Health & Safety", description: "First-aid, regular health checks, and school-wide student safety standards.", icon: "❤️" },
];

interface FacilitiesProps {
  sectionClassName?: string;
}

export default function Facilities({ sectionClassName = "bg-white" }: FacilitiesProps) {
  return (
    <section className={`section ${sectionClassName}`}>
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Facilities</span>
          <h2 className="section-title">A School Built for Confidence</h2>
          <p className="section-subtitle">Our infrastructure supports comfort, safety, and high-quality learning every day.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilities.map((facility) => (
            <motion.div
              key={facility.title}
              initial={
                facility.title === "Library" || facility.title === "Sports Complex"
                  ? { opacity: 0, x: -90 }
                  : facility.title === "Computer Labs"
                    ? { opacity: 0, y: -90 }
                    : facility.title === "Transportation"
                      ? { opacity: 0, y: 90 }
                      : { opacity: 0, x: 90 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.95, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <article className="card group p-6 md:p-7 hover:bg-navy hover:border-navy transition-colors duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl text-red-500">{facility.icon}</span>
                  <h3 className="text-xl font-bold text-navy group-hover:text-white">{facility.title}</h3>
                </div>
                <p className="text-muted text-[15px] leading-relaxed group-hover:text-white/85">{facility.description}</p>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

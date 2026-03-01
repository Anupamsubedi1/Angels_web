"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 400, suffix: "+", label: "Students" },
  { value: 20, suffix: "+", label: "Teachers" },
  { value: 26, suffix: "", label: "Years" },
  { value: 98, suffix: "%", label: "Pass Rate" },
];

const principalMessage =
  "“Our mission is to empower every student with knowledge, confidence, and character. We focus on creating thinkers, leaders, and compassionate citizens for a changing world. Every learner at our school is encouraged to ask questions, explore new ideas, and build strong values through everyday practice. Alongside academic excellence, we place equal importance on discipline, creativity, collaboration, and emotional growth. Together with our teachers and parents, we are committed to creating a joyful environment where children feel safe, respected, and inspired to achieve their best potential.”";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;

    let current = 0;
    const step = Math.max(1, Math.ceil(target / 95));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 65);

    return () => clearInterval(timer);
  }, [target, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

interface AboutProps {
  sectionClassName?: string;
}

export default function About({ sectionClassName = "bg-white" }: AboutProps) {
  const principalRef = useRef<HTMLParagraphElement | null>(null);
  const principalInView = useInView(principalRef, { once: true, margin: "-100px" });
  const [typedPrincipal, setTypedPrincipal] = useState("");

  useEffect(() => {
    if (!principalInView) return;

    let charIndex = 0;
    const timer = setInterval(() => {
      charIndex += 1;
      setTypedPrincipal(principalMessage.slice(0, charIndex));
      if (charIndex >= principalMessage.length) {
        clearInterval(timer);
      }
    }, 14);

    return () => clearInterval(timer);
  }, [principalInView]);

  return (
    <section className={`section ${sectionClassName}`}>
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">About Us</span>
          <h2 className="section-title">A Caring and High-Performance Learning Culture</h2>
          <p className="section-subtitle">We blend academic rigor with creativity, sports, and values to shape confident learners.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-10">
          <motion.div initial={{ opacity: 0, scale: 0.92, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.75, ease: "easeOut" }} viewport={{ once: true }}>
            <div className="card p-7 md:p-8">
              <h3 className="text-2xl font-bold text-navy mb-4">Why Parents Trust Us</h3>
              <p className="text-muted text-[16px] leading-relaxed mb-4">
                At Angel&apos;s World International Academy, every child is known by name and supported by an experienced faculty team.
              </p>
              <p className="text-muted text-[16px] leading-relaxed">
                Our classrooms are future-ready, and our student development model balances academics, leadership, and life skills.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={
                  index === 0
                    ? { opacity: 0, x: -70 }
                    : index === 1
                      ? { opacity: 0, y: -70 }
                      : index === 2
                        ? { opacity: 0, y: 70 }
                        : { opacity: 0, x: 70 }
                }
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <article className="card p-5 text-center">
                  <p className="text-3xl font-black text-navy mb-2"><Counter target={item.value} suffix={item.suffix} /></p>
                  <p className="text-sm text-muted font-semibold">{item.label}</p>
                </article>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-navy rounded-3xl p-8 md:p-10 text-white grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="w-full rounded-2xl border border-white/20 bg-white/10 p-2">
              <img src="/images/placeholders/principal_photo.jpg" alt="Principal photo" className="w-full h-auto object-contain rounded-xl" />
            </div>
          </div>
          <div>
            <p className="text-aqua uppercase text-xs font-bold tracking-[0.12em] mb-3">From the Principal&apos;s Desk</p>
            <h3 className="text-3xl font-black mb-4">Tikaram Sharma</h3>
            <p ref={principalRef} className="text-white/80 leading-relaxed text-[16px] min-h-[260px]">
              {typedPrincipal}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

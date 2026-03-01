"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";

const faqs = [
  {
    q: "What grades do you offer?",
    a: "We provide education from Nursery to Grade 10 with age-appropriate curriculum pathways.",
  },
  {
    q: "How can I apply for admission?",
    a: "You can apply through the admission form on the Contact Us page, then our team will guide you through assessment and enrollment.",
  },
  {
    q: "Do you offer transportation?",
    a: "Yes, we offer reliable transportation across major routes with trained drivers and monitored safety practices.",
  },
  {
    q: "What are your school hours?",
    a: "Our office operates Sunday to Friday from 7:00 AM to 4:00 PM.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Quick answers to the most common questions from parents and guardians."
          imageUrl="https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&w=1800&q=80"
        />

        <section className="section bg-white/60">
          <div className="page-container max-w-4xl">
            <div className="space-y-4">
              {faqs.map((item, idx) => {
                const open = openIndex === idx;
                return (
                  <article key={item.q} className="card p-0 overflow-hidden">
                    <button
                      onClick={() => setOpenIndex(open ? -1 : idx)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-3"
                    >
                      <h3 className="font-bold text-navy text-base md:text-lg">{item.q}</h3>
                      <span className={`text-navy transition-transform ${open ? "rotate-45" : ""}`}>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4v16m8-8H4" />
                        </svg>
                      </span>
                    </button>
                    {open && <p className="px-6 pb-5 text-muted leading-relaxed">{item.a}</p>}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

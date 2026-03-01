"use client";

import { useState, type FormEvent } from "react";

const steps = ["Inquiry", "Application", "Assessment", "Enrollment"];

export default function Admissions() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section bg-mint">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Admissions</span>
          <h2 className="section-title">Your Child&apos;s Journey Starts Here</h2>
          <p className="section-subtitle">Simple, transparent, and parent-friendly admission process for every grade level.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-7 lg:gap-10 items-start">
          <article className="card no-aqua-hover p-7 md:p-8">
            <h3 className="text-2xl font-bold text-navy mb-5">Admission Process</h3>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-navy text-white text-sm font-bold flex items-center justify-center mt-0.5">{index + 1}</div>
                  <div>
                    <p className="text-lg font-bold text-navy leading-tight">{step}</p>
                    <p className="text-muted text-[15px]">Complete this stage with our admissions team guidance.</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="card no-aqua-hover p-7 md:p-8">
            <h3 className="text-2xl font-bold text-navy mb-5">Quick Application</h3>
            {submitted ? (
              <div className="soft-panel p-6 text-center">
                <p className="text-navy text-xl font-bold mb-2">Application Submitted</p>
                <p className="text-muted">Our team will contact you shortly with the next steps.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input required placeholder="Student name" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <input required placeholder="Parent/Guardian name" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <input required placeholder="Email address" type="email" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <input required placeholder="Phone number" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <button className="w-full rounded-full bg-navy text-white font-bold py-3.5">Submit Application</button>
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

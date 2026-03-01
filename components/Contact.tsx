"use client";

import { useState, type FormEvent } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="section bg-white">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">Let&apos;s Talk About Your Child&apos;s Future</h2>
          <p className="section-subtitle">Reach us for admissions, academic questions, school visits, or general inquiries.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-7 lg:gap-10">
          <article className="card no-aqua-hover p-7 md:p-8">
            <h3 className="text-2xl font-bold text-navy mb-5">Contact Information</h3>
            <div className="space-y-4 text-[15px] text-muted">
              <p><span className="font-bold text-navy">Address:</span> Kathmandu, Nepal</p>
              <p><span className="font-bold text-navy">Phone:</span> +977-01-1234567</p>
              <p><span className="font-bold text-navy">Email:</span> info@awia.edu.np</p>
              <p><span className="font-bold text-navy">Office Hours:</span> Sun–Fri, 7:00 AM – 4:00 PM</p>
            </div>
            <div className="soft-panel mt-6 p-4 text-sm text-muted">School visits are available by prior appointment.</div>
          </article>

          <article className="card no-aqua-hover p-7 md:p-8">
            <h3 className="text-2xl font-bold text-navy mb-5">Send a Message</h3>
            {sent ? (
              <div className="soft-panel p-6 text-center">
                <p className="text-xl font-bold text-navy mb-2">Message Sent Successfully</p>
                <p className="text-muted">Our team will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <input required placeholder="Full name" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <input required placeholder="Email address" type="email" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <input required placeholder="Subject" className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px]" />
                <textarea required placeholder="Write your message" rows={5} className="w-full rounded-xl border border-gray-200 bg-pink/55 px-4 py-3.5 text-[15px] resize-none" />
                <button className="w-full rounded-full bg-navy text-white font-bold py-3.5">Send Message</button>
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}

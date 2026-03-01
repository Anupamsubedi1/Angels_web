"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  const submit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <section className="relative min-h-screen overflow-hidden bg-white">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "url(https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1920&q=80)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="relative z-10 page-container min-h-screen pt-[176px] md:pt-[196px] pb-12 md:pb-16 flex items-center justify-center">
            <div className="w-full max-w-2xl rounded-3xl border border-white/25 bg-white/95 p-7 md:p-10 shadow-[0_20px_40px_rgba(12,44,71,0.24)]">
              <p className="inline-flex rounded-full bg-aqua px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.1em] text-navy">Parent Portal</p>
              <h1 className="mt-4 text-3xl md:text-4xl font-black text-navy">Sign In / Sign Up</h1>
              <p className="mt-3 text-muted">Access school updates, attendance and notices from one secure account.</p>

              <div className="mt-7 grid grid-cols-2 rounded-xl bg-mint p-1.5">
                <button
                  onClick={() => setMode("signin")}
                  className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${mode === "signin" ? "bg-navy text-white" : "text-navy hover:bg-white"}`}
                  type="button"
                >
                  Sign In
                </button>
                <button
                  onClick={() => setMode("signup")}
                  className={`rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${mode === "signup" ? "bg-navy text-white" : "text-navy hover:bg-white"}`}
                  type="button"
                >
                  Sign Up
                </button>
              </div>

              <AnimatePresence mode="wait">
                {mode === "signin" ? (
                  <motion.form
                    key="signin"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={submit}
                    className="mt-6 space-y-4"
                  >
                    <input required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px]" placeholder="Email address" type="email" />
                    <input required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px]" placeholder="Password" type="password" />
                    <button className="w-full rounded-full bg-yellow text-navy font-bold py-3.5 hover:bg-aqua transition-colors" type="submit">Sign In</button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="signup"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={submit}
                    className="mt-6 space-y-4"
                  >
                    <input required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px]" placeholder="anupam subedi" />
                    <input required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px]" placeholder="Email address" type="email" />
                    <input required className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-[15px]" placeholder="Create password" type="password" />
                    <button className="w-full rounded-full bg-yellow text-navy font-bold py-3.5 hover:bg-aqua transition-colors" type="submit">Create Account</button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

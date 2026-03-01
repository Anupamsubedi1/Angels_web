"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Service", href: "/service" },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "FAQ", href: "/faq" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="z-[999] w-full" style={{ position: "fixed", top: 0, left: 0, right: 0 }}>
        <div className="bg-yellow border-b border-navy/20">
          <div className="page-container h-12 md:h-[52px] flex items-center justify-between text-navy text-[14px] md:text-[15px] font-semibold">
            <div className="flex items-center gap-5">
              <span>+977-01-1234567</span>
              <span className="hidden md:inline">info@awia.edu.np</span>
            </div>
            <div className="flex items-center gap-5 md:gap-6">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-green transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 22v-8h2.6l.4-3h-3v-1.9c0-.9.3-1.6 1.6-1.6h1.5V4.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4V11H8v3h2.5v8h3z" />
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-green transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm11.5 1.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-green transition-colors">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23 12s0-3.4-.4-5c-.2-.9-.9-1.6-1.8-1.8C19.2 4.8 12 4.8 12 4.8s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 8.6 1 12 1 12s0 3.4.4 5c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-5 .4-5zM10 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="bg-navy shadow-[0_12px_24px_rgba(12,44,71,0.25)]" style={{ position: "relative", zIndex: 1000 }}>
          <div className="page-container h-[84px] md:h-[88px] flex items-center justify-between gap-5">
            <Link href="/" className="flex items-center gap-3.5 shrink-0 text-white">
              <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center">AW</div>
              <div className="leading-tight">
                <p className="font-bold text-[16px] tracking-wide">ANGEL&apos;S WORLD</p>
                <p className="text-aqua text-[11px] tracking-[0.15em] font-semibold uppercase">International Academy</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-2 relative">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link key={link.href} href={link.href} className={`relative px-4 py-2.5 rounded-full text-[13px] font-semibold text-white hover:bg-aqua hover:text-navy transition-colors ${active ? "bg-aqua text-navy" : ""}`}>
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-aqua -z-10"
                        transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link href="/auth" className="hidden lg:inline-flex bg-[#00A63E] text-white rounded-full px-5 py-2.5 text-sm font-bold hover:bg-[#00A63E] hover:text-white transition-colors">
              Sign In / Sign Up
            </Link>

            <button onClick={() => setOpen((p) => !p)} className="lg:hidden w-11 h-11 rounded-lg border border-white/30 text-white" aria-label="Toggle menu">
              <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/40 z-40 lg:hidden" />
            <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.25 }} className="fixed right-0 top-0 bottom-0 z-50 w-[300px] bg-navy p-7 lg:hidden">
              <div className="flex justify-between items-center mb-6 text-white">
                <p className="font-bold text-lg">Menu</p>
                <button onClick={() => setOpen(false)} aria-label="Close menu">✕</button>
              </div>
              <nav className="space-y-2.5">
                {links.map((link) => (
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`block px-4 py-3 rounded-xl text-sm font-semibold ${pathname === link.href ? "bg-aqua text-navy" : "text-white hover:bg-white/10"}`}>
                    {link.label}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Reusable Framer Motion variants for consistent animations across the site.
 */

import type { Variants } from "framer-motion";

/* ── Fade In from bottom (default section reveal) ── */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ── Fade In from left ── */
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ── Fade In from right ── */
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ── Simple fade ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ── Scale on hover (for cards) ── */
export const hoverScale = {
  whileHover: { scale: 1.04, transition: { duration: 0.3 } },
  whileTap: { scale: 0.97 },
};

/* ── Stagger container ── */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/* ── Stagger item (child) ── */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/* ── Navbar shrink variant ── */
export const navbarVariants: Variants = {
  top: { height: 80, boxShadow: "none" },
  scrolled: {
    height: 64,
    boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
    transition: { duration: 0.3 },
  },
};

/* ── Mobile menu slide ── */
export const mobileMenuVariants: Variants = {
  closed: {
    x: "100%",
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  open: {
    x: 0,
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

/* ── Dropdown animation ── */
export const dropdownVariants: Variants = {
  closed: {
    opacity: 0,
    y: -10,
    scaleY: 0.95,
    transition: { duration: 0.2 },
  },
  open: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

/* ── Lightbox modal ── */
export const lightboxVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.85,
    transition: { duration: 0.2 },
  },
};

/* ── Float animation for decorative elements ── */
export const floatAnimation = {
  y: [0, -15, 0],
  transition: {
    duration: 4,
    ease: "easeInOut" as const,
    repeat: Infinity,
  },
};

/* ── Button hover ── */
export const buttonHover = {
  whileHover: { scale: 1.05, transition: { duration: 0.2 } },
  whileTap: { scale: 0.95 },
};

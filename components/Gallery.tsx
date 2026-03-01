"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/data/gallery";

export default function Gallery() {
  const [[activeIndex, direction], setActiveIndex] = useState<[number, number]>([0, 0]);

  const paginate = (nextDirection: number) => {
    setActiveIndex(([prev]) => {
      const next = (prev + nextDirection + galleryImages.length) % galleryImages.length;
      return [next, nextDirection];
    });
  };

  const activeImage = galleryImages[activeIndex];

  return (
    <section className="section bg-white">
      <div className="page-container">
        <div className="section-head">
          <span className="section-label">Gallery</span>
          <h2 className="section-title">Photo Gallery</h2>
          <p className="section-subtitle">Swipe photos left or right to view one image at a time.</p>
        </div>

        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl card bg-navy/95">
            <AnimatePresence custom={direction} mode="wait">
              <motion.article
                key={activeImage.id}
                custom={direction}
                initial={{ x: direction > 0 ? 140 : -140, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction > 0 ? -140 : 140, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -90) paginate(1);
                  if (info.offset.x > 90) paginate(-1);
                }}
                className="group"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-navy/85">
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    className="h-full w-full object-cover group-hover:object-contain transition-all duration-300"
                  />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button onClick={() => paginate(-1)} className="rounded-full bg-navy text-white px-4 py-2 text-sm font-bold hover:bg-aqua hover:text-navy transition-colors">Prev</button>
          <span className="text-sm font-semibold text-muted">{activeIndex + 1} / {galleryImages.length}</span>
          <button onClick={() => paginate(1)} className="rounded-full bg-navy text-white px-4 py-2 text-sm font-bold hover:bg-aqua hover:text-navy transition-colors">Next</button>
        </div>
      </div>
    </section>
  );
}

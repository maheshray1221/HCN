"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function GetInTouch() {
  return (
    <section className="px-6 py-6 md:px-12 lg:px-6">
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl"
        style={{ backgroundColor: "#F5820A" }}
      >
        {/* ── Concentric circles — right side decoration ─────────────────── */}
        <div className="pointer-events-none absolute -right-16 top-1/2 -translate-y-1/2">
          {[380, 300, 220, 150, 90, 40].map((size, i) => (
            <motion.div
              key={size}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.07,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: size,
                height: size,
                backgroundColor: `rgba(255,255,255,${0.07 + i * 0.055})`,
              }}
            />
          ))}
        </div>

        {/* ── Content ────────────────────────────────────────────────────── */}
        <div className="relative z-10 px-10 py-8 md:px-14 md:py-6 ">
          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mb-4 max-w-md text-3xl font-extrabold leading-tight text-white md:text-4xl"
          >
            Let's Get In Touch.
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mb-10 max-w-xs text-sm leading-relaxed text-white/80"
          >
            Your laboratory instruments should serve you, not the other way
            around. We're happy to help you.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4"
          >
            {/* Book a discovery call */}
            <Link href={"/contact"}>
              <Button className="group flex h-14 items-center gap-3 rounded-full bg-gray-900 pl-6 pr-2 text-sm font-semibold text-white hover:bg-gray-800 active:scale-95">
                Book a discovery call
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-0.5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" fill="rgba(255,255,255,0.15)" />
                    <circle
                      cx="7"
                      cy="7"
                      r="3.5"
                      fill="rgba(255,255,255,0.5)"
                    />
                  </svg>
                </span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

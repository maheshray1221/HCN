// components/WhatWeOffer.tsx
"use client";

import { useRef } from "react";
import { easeIn, motion, useInView } from "framer-motion";
import { Wifi, Monitor, Router } from "lucide-react";

const services = [
  {
    icon: Wifi,
    title: "High-Speed Connectivity",
    description:
      "Experience smooth browsing, streaming, and gaming with speeds up to 500 Mbps.",
  },
  {
    icon: Monitor,
    title: "OTT Subscriptions",
    description:
      "Enjoy access to popular OTT platforms and live TV channels with the plans.",
  },
  {
    icon: Router,
    title: "Free to use router",
    description:
      "Our exclusive offers gets you a free-to-use router with selected plans.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeIn },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn },
  },
};

export default function WhatWeOffer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gray-50 py-20 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: "radial-gradient(circle, #c8c8c8 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Decorative arc rings — top-left */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 h-[340px] w-[340px] rounded-full border border-slate-300/60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-10 -left-10 h-[220px] w-[220px] rounded-full border border-slate-300/40"
        aria-hidden
      />

      {/* Decorative arc rings — top-right */}
      <div
        className="pointer-events-none absolute -top-16 -right-16 h-[300px] w-[300px] rounded-full border border-slate-300/60"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-6 -right-6 h-[180px] w-[180px] rounded-full border border-slate-300/40"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl text-center">

        {/* Eyebrow */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mb-4 inline-flex items-center gap-2"
        >
          <Wifi className="h-5 w-5 text-[#F57C00]" />
          <span className="text-sm font-semibold tracking-wide text-gray-500">
            What We Offer
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          transition={{ delay: 0.1 }}
          className="mb-14 text-[clamp(28px,4vw,46px)] font-extrabold leading-tight tracking-tight text-slate-900"
        >
          Seamless{" "}
          <span className="text-[#F57C00]">connectivity</span>{" "}
          &amp; unmatched speed
        </motion.h2>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3 "
        >
          {services.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.09)" }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="group relative rounded-[18px] border border-black/[0.06] hover:border-[#F57C00] bg-white px-7 pb-9 pt-0"
            >
              {/* Floating icon card */}
              <div className="-mt-5 mb-8 inline-flex h-[70px] w-[70px] items-center justify-center rounded-2xl border border-black/[0.07] bg-white shadow-md transition-shadow duration-300 group-hover:shadow-lg">
                <Icon
                  className="h-8 w-8 text-[#F57C00] transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
              </div>

              <h3 className="mb-3 text-[20px] font-bold leading-snug text-slate-900">
                {title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-slate-500">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
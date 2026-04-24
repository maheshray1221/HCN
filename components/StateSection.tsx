// components/StatsBanner.tsx
"use client";

import { useRef } from "react";
import { easeIn, motion, useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp"; // see below
import Link from "next/link";
import { ExternalLink } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const stats = [
  {
    id: "customers",
    prefix: "",
    value: 250000,
    suffix: "+",
    display: "250,000+", // fallback / non-numeric label
    isNumeric: true,
    label: "Broadband Customers",
  },
  {
    id: "fiber",
    prefix: "",
    value: 47000,
    suffix: " kms of",
    display: "47,000 kms of",
    isNumeric: true,
    label: "Optical fiber coverage",
  },
  {
    id: "operations",
    prefix: "Over ",
    value: 2,
    suffix: " decades of",
    display: "Over 2 decades of",
    isNumeric: true,
    label: "Operations",
  },
];

const cities = [
  "Ahmedabad",
  "Aurangabad",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Kakinada",
  "Mumbai",
  "Nagpur",
  "Nashik",
  "Navi Mumbai",
  "Navsari",
  "Powai",
  "Pune",
  "Rajkot",
  "Surat",
  "Thane",
  "Vadodara",
  "Valsad",
  "Vapi",
  "Vijayawada",
  "Visakhapatnam",
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const statVariants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeIn },
  },
};

const citiesVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: 0.45, ease: easeIn },
  },
};

// ─── Stat Item ────────────────────────────────────────────────────────────────

function StatItem({
  stat,
  isInView,
  isLast,
}: {
  stat: (typeof stats)[0];
  isInView: boolean;
  isLast: boolean;
}) {
  const count = useCountUp({
    end: stat.value,
    duration: 2000,
    start: isInView,
    // For 250000 → format as "250,000"
    format: (n) =>
      stat.value >= 1000 ? n.toLocaleString("en-IN") : n.toString(),
  });

  return (
    <motion.div
      variants={statVariants}
      className={`relative w-full px-4 py-2 text-center ${
        !isLast
          ? "after:absolute after:right-0 after:top-[10%] after:h-[80%] after:w-px after:bg-white/25"
          : ""
      }`}
    >
      <span className="mb-1 block text-[clamp(22px,3.5vw,38px)] font-extrabold leading-tight text-white">
        {isInView ? `${stat.prefix}${count}${stat.suffix}` : stat.display}
      </span>
      <span className="block text-[clamp(13px,1.8vw,19px)] font-bold text-white">
        {stat.label}
      </span>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function StatsBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div>
      {/* ── ISO Yellow Banner ── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bg-[#f5c800] w-full px-4 py-3 text-center text-[13.5px] font-medium text-slate-900 sm:text-sm"
      >
        We are an ISO 9001:2015 certified company, committed to quality and
        excellence. Click here to{" "}
        <Link
          href="/certificate"
          className="inline-flex items-center gap-0.5 font-bold underline underline-offset-2 hover:opacity-75 transition-opacity"
        >
          view our certificate
          <ExternalLink className="ml-0.5 h-3 w-3" strokeWidth={2.5} />
        </Link>
        .
      </motion.div>

      {/* ── Red Stats Section ── */}
      <section
        ref={ref}
        className="w-full overflow-hidden bg-[#F57C00] px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mx-auto w-full max-w-5xl">
          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-8 grid w-full grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0"
          >
            {stats.map((stat, i) => (
              <StatItem
                key={stat.id}
                stat={stat}
                isInView={isInView}
                isLast={i === stats.length - 1}
              />
            ))}
          </motion.div>

          {/* Cities */}
          <motion.div
            variants={citiesVariants}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mx-auto flex w-full max-w-4xl flex-wrap justify-center gap-x-2 gap-y-2 text-center text-[12px] text-white/80 sm:text-sm"
          >
            {cities.map((city, i) => (
              <span key={i} className="whitespace-nowrap">
                {city}
                {i < cities.length - 1 && (
                  <span className="ml-2 text-white/50">|</span>
                )}
              </span>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

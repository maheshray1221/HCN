// components/ConnectivityRevolution.tsx
"use client";

import { useRef } from "react";
import { easeIn, motion, useInView } from "framer-motion";
import { Wrench, Activity, Users } from "lucide-react";
import Image from "next/image";

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: Wrench,
    color: "orange" as const,
    title: "Free Installation",
    description:
      "No hidden costs. Get connected with professional setup at zero initial charge.",
  },
  {
    icon: Activity,
    color: "blue" as const,
    title: "99.9% Uptime",
    description:
      "Redundant fiber backbones ensure you're always online when it matters most.",
  },
  {
    icon: Users,
    color: "purple" as const,
    title: "Local Expert Support",
    description:
      "No call centers. Talk directly to local technicians who understand your area.",
  },
];

const colorMap = {
  orange: {
    wrapper: "bg-orange-50 border border-orange-200",
    icon: "text-orange-500",
  },
  blue: {
    wrapper: "bg-blue-50 border border-blue-200",
    icon: "text-blue-500",
  },
  purple: {
    wrapper: "bg-violet-50 border border-violet-200",
    icon: "text-violet-500",
  },
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn, delay },
  },
});

const featureVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const featureItemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: easeIn },
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ConnectivityRevolution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="overflow-hidden bg-gray-50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* ── LEFT COLUMN ── */}
        <div>
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp(0)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-3 text-[13px] font-semibold uppercase tracking-widest text-[#F57C00]"
          >
            Experience the Connectivity Revolution
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-4 text-[clamp(26px,3vw,40px)] font-extrabold leading-tight tracking-tight text-slate-900"
          >
            We don&apos;t just provide internet; we build the{" "}
            <span className="text-[#F57C00]">infrastructure</span> that
            powers your life
          </motion.h2>

          {/* Sub-heading */}
          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-10 max-w-md text-[15px] leading-relaxed text-slate-500"
          >
            We build the infrastructure that powers your lifestyle and
            business — from the first cable to the last mile.
          </motion.p>

          {/* Feature List */}
          <motion.div
            variants={featureVariants}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="flex flex-col gap-7"
          >
            {features.map(({ icon: Icon, color, title, description }) => (
              <motion.div
                key={title}
                variants={featureItemVariants}
                className="flex gap-4"
              >
                {/* Icon */}
                <div
                  className={`mt-0.5 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${colorMap[color].wrapper}`}
                >
                  <Icon
                    className={`h-5 w-5 ${colorMap[color].icon}`}
                    strokeWidth={2}
                  />
                </div>

                {/* Text */}
                <div>
                  <h4 className="mb-1 text-[15px] font-bold text-slate-900">
                    {title}
                  </h4>
                  <p className="text-[13.5px] leading-relaxed text-slate-500">
                    {description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN — Staggered Photo Collage ── */}
        <div className="relative h-[420px] md:h-[480px]">

          {/* Dot pattern bg */}
          <div
            className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 rounded-xl opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(circle, #cbd5e1 1.5px, transparent 1.5px)",
              backgroundSize: "16px 16px",
            }}
            aria-hidden
          />

          {/* Photo 2 — top-right, behind */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: -20 }}
            animate={
              isInView ? { opacity: 1, x: 0, y: 0 } : {}
            }
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute right-0 top-0 z-10 h-[62%] w-[55%] overflow-hidden rounded-2xl shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1606904825846-647eb07f5be2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Network rack infrastructure"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 55vw, 300px"
            />
          </motion.div>

          {/* Photo 1 — bottom-left, front */}
          <motion.div
            initial={{ opacity: 0, x: -40, y: 40 }}
            animate={
              isInView ? { opacity: 1, x: 0, y: 0 } : {}
            }
            transition={{
              duration: 0.7,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-0 left-0 z-20 h-[72%] w-[62%] overflow-hidden rounded-2xl shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1587560699334-bea93391dcef?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Fiber optic cables being installed"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 62vw, 340px"
            />
          </motion.div>

          {/* Floating stat pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-[26%] right-[4%] z-30 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
              <Activity className="h-4 w-4 text-green-600" strokeWidth={2} />
            </span>
            <div>
              <p className="text-[11px] font-medium text-slate-400">Network Status</p>
              <p className="text-[13px] font-bold text-slate-900">99.9% Online</p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
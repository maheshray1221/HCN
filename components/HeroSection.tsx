// components/HeroSection.tsx
"use client";

import { easeIn, motion } from "framer-motion";
import { Phone, Wrench, Activity, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn, delay },
  }),
};

const trustItems = [
  { icon: Phone, label: "24/7 Support" },
  { icon: Wrench, label: "Free Installation" },
  { icon: Activity, label: "99.9% Uptime" },
];

const services = [
  "Broadband",
  "Lease Line",
  "Cable TV",
  "IPTV",
  "Generator Rental",
  "Corbett Weddings",
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 text-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1644088379091-d574269d422f?q=80&w=1393&auto=format&fit=crop')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2 text-sm font-medium text-white shadow-sm"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-orange-400" />
          Trusted by 10,000+ Homes &amp; Businesses
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="max-w-3xl text-[clamp(36px,6vw,68px)] font-extrabold leading-[1.08] tracking-tight text-white"
        >
          High-Speed Broadband Smart &amp;
          <span className="text-orange-400">Business Solutions</span>
        </motion.h1>

        {/* Services */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.3}
          className="mt-5 max-w-xl text-[clamp(14px,2vw,17px)] leading-relaxed text-white/80"
        >
          {services.map((s, i) => (
            <span key={i}>
              <span className="font-medium text-white">{s}</span>
              {i < services.length - 1 && (
                <span className="mx-2 text-white/40">•</span>
              )}
            </span>
          ))}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            size="lg"
            className="rounded-full bg-orange-500 px-8 py-6 text-[15px] font-semibold text-white hover:bg-orange-600 transition-all"
          >
            Get New Connection
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-white/30 bg-white/10 backdrop-blur-md px-7 py-6 text-[15px] font-semibold text-white  transition-all"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded bg-[#25D366] mr-2">
              <MessageCircle className="h-3 w-3 text-white fill-white" />
            </span>
            WhatsApp Now
          </Button>
        </motion.div>

        {/* Trust Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.55}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-12"
        >
          {trustItems.map(({ icon: Icon, label }, i) => (
            <div key={label} className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-md">
                <Icon className="h-4 w-4 text-orange-400" />
              </div>
              <span className="text-[13px] font-semibold uppercase tracking-wide text-white/80">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

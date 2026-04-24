// components/ContactSection.tsx
"use client";

import { useRef } from "react";
import { easeIn, easeInOut, motion, useInView } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

const contactItems = [
  {
    id: "phone",
    icon: Phone,
    label: "Call Now",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    iconBg: "bg-orange-50 border border-orange-200",
    iconColor: "text-orange-500",
  },
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp Us",
    value: "Chat with Support",
    href: "https://wa.me/919876543210",
    iconBg: "bg-green-50 border border-green-200",
    iconColor: "text-green-600",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn, delay },
  },
});

const contactRowVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: 0.3 + i * 0.12,
      ease: easeIn,
    },
  }),
};

const mapVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 24 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, delay: 0.2, ease: easeIn},
  },
};

const pinBounce = {
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 1.8,
      repeat: Infinity,
      ease: easeInOut,
    },
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* ── LEFT — Text + Contact Rows ── */}
        <div>
          {/* Eyebrow */}
          <motion.p
            variants={fadeUp(0)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-3 text-[12.5px] font-bold uppercase tracking-widest text-[#F57C00]"
          >
            Get in Touch
          </motion.p>

          {/* Heading */}
          <motion.h2
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-4 text-[clamp(26px,3vw,40px)] font-extrabold leading-tight tracking-tight text-slate-900"
          >
            Ready for <span className="text-[#F57C00]">Fast Internet?</span> 
          </motion.h2>

          {/* Subtext */}
          <motion.p
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="mb-10 max-w-sm text-[16px] leading-relaxed text-slate-500"
          >
            Get in touch today for a site survey or to choose your plan.
            Our experts are standing by.
          </motion.p>

          {/* Contact Rows */}
          <div className="flex flex-col gap-4">
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  custom={i}
                  variants={contactRowVariants}
                  initial="hidden"
                  animate={isInView ? "show" : "hidden"}
                >
                  <Link
                    href={item.href}
                    target={item.id === "whatsapp" ? "_blank" : undefined}
                    rel={
                      item.id === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                  >
                    {/* Icon */}
                    <div
                      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${item.iconBg} transition-transform duration-200 group-hover:scale-110`}
                    >
                      <Icon
                        className={`h-5 w-5 ${item.iconColor}`}
                        strokeWidth={2}
                      />
                    </div>

                    {/* Text */}
                    <div>
                      <p className="mb-0.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                        {item.label}
                      </p>
                      <p className="text-[15.5px] font-bold text-slate-900">
                        {item.value}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── RIGHT — Map Placeholder Card ── */}
        <motion.div
          variants={mapVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          <div
            className="relative flex h-[320px] flex-col items-center justify-center gap-4 overflow-hidden rounded-[20px] border border-slate-200 bg-slate-200 lg:h-[360px]"
          >
            {/* Dot grid texture */}
            <div
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
              aria-hidden
            />

            {/* Subtle vignette */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(226,232,240,0.6)_100%)]" />

            {/* Bouncing Pin */}
            <motion.div
              variants={pinBounce}
              animate="animate"
              className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-slate-300 bg-white shadow-lg"
            >
              <MapPin
                className="h-6 w-6 text-slate-500"
                strokeWidth={1.8}
              />
            </motion.div>

            {/* Address label */}
            <p className="relative z-10 text-center text-[13.5px] font-600 font-semibold text-slate-600">
              Main Office: Ramnagar, Corbett City
            </p>

            {/* Optional — replace with real Google Maps embed */}
            
            <iframe
              src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
              className="absolute inset-0 h-full w-full rounded-[20px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
           
          </div>

          {/* Below card hint */}
          <p className="mt-3 text-center text-[12px] text-slate-400">
            Click to open in Google Maps
          </p>
        </motion.div>

      </div>
    </section>
  );
}
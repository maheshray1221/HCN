// components/BeyondConnectivity.tsx
"use client";

import { useRef } from "react";
import { easeIn, motion, useInView } from "framer-motion";
import { ChevronRight, Zap, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// ─── Data ─────────────────────────────────────────────────────────────────────

const services = [
  {
    id: "generator",
    badge: "Enterprise",
    badgeColor: "bg-orange-500",
    icon: Zap,
    title: "Silent Generator Rental",
    description:
      "Power backup solutions for industries, banks, and major events with silent operation.",
    cta: "Enquire Now",
    href: "/generator-rental",
    image:
      "https://images.unsplash.com/photo-1705051278299-7e64ba21437a?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Industrial silent generator",
  },
  {
    id: "wedding",
    badge: "Lifestyle",
    badgeColor: "bg-blue-500",
    icon: Heart,
    title: "Corbett Wedding Services",
    description:
      "Dream destination weddings in the heart of Jim Corbett. Event planning and execution.",
    cta: "View Packages",
    href: "/wedding-services",
    image:
      "https://images.unsplash.com/photo-1587271636175-90d58cdad458?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    imageAlt: "Destination wedding venue in Jim Corbett",
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const headingVariants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeIn },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: i * 0.15,
      ease: easeIn,
    },
  }),
};

const contentVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeIn },
  },
};

// ─── Service Card ─────────────────────────────────────────────────────────────

function ServiceCard({
  service,
  index,
  isInView,
}: {
  service: (typeof services)[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "show" : "hidden"}
      className="group relative overflow-hidden rounded-[20px]"
      style={{ height: "clamp(300px, 45vw, 440px)" }}
    >
      {/* Background Image with zoom on hover */}
      <div className="absolute inset-0 overflow-hidden rounded-[20px]">
        <motion.div
          className="h-full w-full"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </motion.div>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,10,25,0.93)] via-[rgba(5,10,25,0.4)] to-[rgba(5,10,25,0.1)]" />

      {/* Card Content */}
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        transition={{ delay: index * 0.15 + 0.25 }}
        className="absolute bottom-0 left-0 right-0 p-6 sm:p-7"
      >
        {/* Badge */}
        <span
          className={`mb-3 inline-block rounded-full ${service.badgeColor} px-3 py-1 text-[11.5px] font-bold tracking-wide text-white`}
        >
          {service.badge}
        </span>

        {/* Title */}
        <h3 className="mb-2 text-[clamp(17px,2vw,21px)] font-extrabold leading-snug text-white">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mb-5 text-[13.5px] leading-relaxed text-slate-300">
          {service.description}
        </p>

        {/* CTA Link */}
        <Link
          href={service.href}
          className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-bold text-white transition-all duration-200 hover:gap-3"
        >
          {service.cta}
          <ChevronRight
            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
            strokeWidth={2.5}
          />
        </Link>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function BeyondConnectivity() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="bg-gray-900 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <motion.div
          variants={headingVariants}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mb-12"
        >
          <p className="mb-2 text-[13px] font-semibold uppercase tracking-widest text-[#F57C00]">
            Beyond Connectivity
          </p>
          <h2 className="text-[clamp(22px,3vw,36px)] font-extrabold leading-snug text-gray-50">
            Specialized services for events
            <br className="hidden sm:block" />
            {" "}and enterprise needs.
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              isInView={isInView}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
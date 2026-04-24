"use client";

import { useState } from "react";
import { motion, AnimatePresence, easeInOut } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

// ─── FAQ Data ─────────────────────────────────────────────────────────────────
const faqs: FaqItem[] = [
  {
    id: 1,
    question: "What industries do you serve?",
    answer:
      "We serve a wide range of industries including automotive, aerospace, heavy manufacturing, food processing, pharmaceuticals, oil & gas, and construction. Our team adapts industrial solutions to meet the unique demands of each sector with precision and reliability.",
  },
  {
    id: 2,
    question: "How long does a typical project take?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam ut justo eu mi fermentum blandit. Duis ut vestibulum orci, scelerisque vulputate justo. Aliquam cursus erat nisi, at porttitor leo volutpat et. Aenean facilisis libero mauris, sit amet fermentum nisl cursus vel.",
  },
  {
    id: 3,
    question: "Do you offer maintenance and support services?",
    answer:
      "Yes, we provide comprehensive maintenance and support services including preventive maintenance programs, emergency breakdown support, remote diagnostics, on-site technician visits, and annual service contracts tailored to your operational needs.",
  },
  {
    id: 4,
    question: "What technologies do you use?",
    answer:
      "We leverage cutting-edge technologies including PLC/SCADA systems, IoT-enabled sensors, AI-based predictive maintenance, CAD/CAM design tools, robotic automation, and Industry 4.0 solutions to deliver smarter, more efficient industrial systems.",
  },
  {
    id: 5,
    question: "Can you upgrade existing industrial systems?",
    answer:
      "Absolutely. We specialize in retrofitting and upgrading legacy industrial systems with modern automation, control systems, and energy-efficient components — minimizing downtime and maximizing the ROI of your existing infrastructure.",
  },
  {
    id: 6,
    question: "How do I get started with Machvex?",
    answer:
      "Getting started is simple. Reach out through our contact form, call our helpline, or click 'Ask An Expert' below. We'll schedule a free consultation to assess your requirements and propose a tailored solution.",
  },
];

// ─── Framer Motion Variants ───────────────────────────────────────────────────
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeInOut },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeInOut },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: easeInOut },
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function FaqSection() {
  // FAQ id=2 open by default — matches the screenshot exactly
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="w-full bg-white py-14 sm:py-16 md:py-20 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">

        {/* ── Two-column layout ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] xl:grid-cols-[460px_1fr] gap-10 md:gap-12 lg:gap-14 xl:gap-20 items-start">

          {/* ═══════════════════════════════════════════════════════════════
              LEFT COLUMN
          ═══════════════════════════════════════════════════════════════ */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-7 sm:gap-8"
          >
            {/* Eyebrow label */}
            <div>
              <span className="text-[#F07B20] font-semibold text-[13px] sm:text-sm tracking-wide block mb-[6px]">
                Faqs
              </span>

              {/* Main heading */}
              <h2 className="text-[#1a2744] font-extrabold text-[28px] sm:text-[32px] md:text-[36px] lg:text-[38px] xl:text-[42px] leading-[1.18] mb-3 sm:mb-4">
                Frequently Asked Questions
              </h2>

              {/* Subtext */}
              <p className="text-[#6b7280] text-[14px] sm:text-[15px] leading-[1.72] max-w-[370px]">
                Find answers to common questions about our industrial and
                manufacturing services, processes, and support. If you need
                more details, our team is always ready to help.
              </p>
            </div>

            {/* ── "Still Have Questions?" card ─────────────────────── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.22, ease: "easeOut" }}
              className="
                bg-[#f3f4f6] rounded-[18px] sm:rounded-[20px]
                p-5 sm:p-6 md:p-7
                flex flex-col gap-4 sm:gap-5
                w-full max-w-[390px]
              "
            >
              {/* Orange circle icon */}
              <div className="w-[42px] h-[42px] bg-[#F07B20] rounded-full flex items-center justify-center flex-shrink-0">
                <HelpCircle
                  className="text-white w-[20px] h-[20px]"
                  strokeWidth={2.3}
                />
              </div>

              {/* Card text */}
              <div>
                <h3 className="text-[#1a2744] font-bold text-[18px] sm:text-[20px] leading-snug mb-[6px] sm:mb-2">
                  Still Have Questions?
                </h3>
                <p className="text-[#6b7280] text-[13px] sm:text-[14px] leading-[1.68]">
                  Our experts are here to guide you through every step of your
                  industrial transformation journey.
                </p>
              </div>

              {/* CTA */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="
                  bg-[#F07B20] hover:bg-[#d96b10]
                  text-white font-semibold
                  text-[13px] sm:text-[14px]
                  px-6 py-[10px] sm:py-[11px]
                  rounded-full w-fit
                  transition-colors duration-200
                  cursor-pointer
                "
              >
                Ask An Expert
              </motion.button>
            </motion.div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════════════
              RIGHT COLUMN — Accordion list
          ═══════════════════════════════════════════════════════════════ */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="flex flex-col gap-[10px] sm:gap-[11px]"
            >
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;

                return (
                  <motion.div key={faq.id} variants={fadeUp}>

                    {/* ── Question pill button ─────────────────────── */}
                    <motion.button
                      onClick={() => toggle(faq.id)}
                      whileTap={{ scale: 0.993 }}
                      animate={{
                        backgroundColor: isOpen ? "#F07B20" : "#1a2744",
                      }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="
                        w-full flex items-center justify-between
                        px-5 sm:px-6
                        py-[14px] sm:py-[15px] md:py-[16px]
                        rounded-full
                        text-white text-left
                        text-[13px] sm:text-[14px] md:text-[15px]
                        font-semibold leading-snug
                        cursor-pointer focus:outline-none
                        focus-visible:ring-2 focus-visible:ring-[#F07B20] focus-visible:ring-offset-2
                      "
                      aria-expanded={isOpen}
                    >
                      <span className="pr-3 sm:pr-4">{faq.question}</span>

                      {/* Animated +/− icon */}
                      <span className="flex-shrink-0 w-[22px] h-[22px] flex items-center justify-center">
                        <AnimatePresence mode="wait" initial={false}>
                          {isOpen ? (
                            <motion.span
                              key="minus"
                              initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                              animate={{ rotate: 0, opacity: 1, scale: 1 }}
                              exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                              transition={{ duration: 0.18 }}
                            >
                              <Minus
                                className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]"
                                strokeWidth={2.6}
                              />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="plus"
                              initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                              animate={{ rotate: 0, opacity: 1, scale: 1 }}
                              exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                              transition={{ duration: 0.18 }}
                            >
                              <Plus
                                className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]"
                                strokeWidth={2.6}
                              />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </motion.button>

                    {/* ── Answer panel ────────────────────────────── */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.38,
                              ease: [0.4, 0, 0.2, 1],
                            },
                            opacity: {
                              duration: 0.25,
                              ease: "easeInOut",
                            },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="
                            text-[#374151]
                            text-[13px] sm:text-[14px] md:text-[15px]
                            leading-[1.78]
                            pt-[14px] sm:pt-4
                            pb-[10px] sm:pb-3
                            px-1 sm:px-2
                          ">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
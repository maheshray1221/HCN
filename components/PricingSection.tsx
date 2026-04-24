// components/PricingSection.tsx
"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, easeIn } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ─── Data ────────────────────────────────────────────────────────────────────

const SPEEDS = [200, 100, 60, 30] as const;
type Speed = (typeof SPEEDS)[number];

const PLANS: Record<Speed, { days: number; price: number }[]> = {
  200: [
    { days: 30,  price: 1112  },
    { days: 90,  price: 3149  },
    { days: 180, price: 5299  },
    { days: 360, price: 8599  },
  ],
  100: [
    { days: 30,  price: 799   },
    { days: 90,  price: 2299  },
    { days: 180, price: 4199  },
    { days: 360, price: 7499  },
  ],
  60: [
    { days: 30,  price: 549   },
    { days: 90,  price: 1599  },
    { days: 180, price: 2999  },
    { days: 360, price: 5499  },
  ],
  30: [
    { days: 30,  price: 399   },
    { days: 90,  price: 1099  },
    { days: 180, price: 1999  },
    { days: 360, price: 3699  },
  ],
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
  exit:  { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  show:   { opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.45, ease: easeIn } },
  exit:   { opacity: 0, y: -20, scale: 0.96,
    transition: { duration: 0.25, ease: easeIn } },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function PricingCard({
  days, price, speed,
}: {
  days: number; price: number; speed: number;
}) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, boxShadow: "0 16px 40px rgba(0,0,0,0.09)" }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 hover:border-[#F57C00]"
    >
      {/* Badge */}
      <span className="mb-4 inline-block rounded-md bg-[#F57C00] px-2.5 py-1 text-[11.5px] font-bold tracking-wide text-white">
        Unlimited Plan
      </span>

      {/* Duration */}
      <h3 className="mb-3 text-[clamp(22px,2.5vw,30px)] font-extrabold text-gray-900">
        {days} days
      </h3>

      {/* Speed + Price */}
      <div className="mb-4 space-y-0.5">
        <p className="text-sm font-bold text-gray-800">
          Speed: {speed} Mbps
        </p>
        <p className="text-xl font-extrabold text-gray-900">
          ₹{price.toLocaleString("en-IN")}
        </p>
      </div>

      {/* FUP */}
      <div className="space-y-0.5 text-[12.5px] leading-relaxed text-gray-400">
        <p>FUP Data Limit: 3.5 TB/Month</p>
        <p>Post-FUP Speed: 2 Mbps</p>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function PricingSection() {
  const [activeSpeed, setActiveSpeed] = useState<Speed>(200);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="bg-gray-50 px-4 py-20 text-center sm:px-6 lg:px-8"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mb-10 max-w-2xl text-[clamp(24px,3.5vw,40px)] font-extrabold leading-tight tracking-tight text-slate-900"
      >
        We Provide{" "}
        <span className="text-[#F57C00]">Unmatched Pricing</span> to Enjoy
        your Daily Life
      </motion.h2>

      {/* Speed Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex flex-wrap justify-center gap-2.5"
      >
        {SPEEDS.map((speed) => (
          <button
            key={speed}
            onClick={() => setActiveSpeed(speed)}
            className={cn(
              "relative rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
              activeSpeed === speed
                ? "border-red-500 bg-red-50 text-[#F57C00]"
                : "border-slate-300 bg-white text-slate-600 hover:border-red-400 hover:text-[#F57C00]"
            )}
          >
            {activeSpeed === speed && (
              <motion.span
                layoutId="speed-pill"
                className="absolute inset-0 rounded-xl bg-red-50"
                style={{ zIndex: -1 }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            {speed} Mbps
          </button>
        ))}
      </motion.div>

      {/* Cards Grid */}
      <div className="mx-auto mb-6 max-w-5xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpeed}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PLANS[activeSpeed].map((plan) => (
              <PricingCard
                key={`${activeSpeed}-${plan.days}`}
                days={plan.days}
                price={plan.price}
                speed={activeSpeed}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Disclaimer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mx-auto mb-10 max-w-3xl text-[11.5px] leading-relaxed text-slate-400"
      >
        **Fair Usage Policy (FUP) I T &amp; C Apply I **Typical Speed :
        Connectivity type-1:Fiber based Download: 80% &amp; Upload: 80% I
        Connectivity type-2:Docsis_HFC based Download: 80% &amp; Upload: 10Mbps
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Button
          size="lg"
          className="rounded-xl bg-[#F57C00] px-12 py-6 text-[16px] font-bold text-gray-50 shadow-md hover:bg-orange-500 hover:-translate-y-0.5  active:scale-[0.97] transition-all duration-200"
        >
          Apply Now
          <ChevronRight className="ml-1 h-5 w-5" />
        </Button>
      </motion.div>
    </section>
  );
}
// components/Testimonials.tsx
"use client";

import { useRef } from "react";
import { easeIn, motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const featuredReview = {
  rating: 5,
  text: `Have been using Tachyon Broadband since past 6 months now and it has been an amazing experience. Having tried every internet connection in the market from Airtel, BSNL, Reliance to Tikona and Sikka, I can confidently say that it is the best. Airtel can match their reliability but can't compete with the speeds and value for money plans that Tachyon has to offer.`,
  author: "Alpana Choudhary",
};

const sideReviews = [
  {
    id: "anmol",
    rating: 5,
    text: `Tachyon Broadband is very fast broadband service. After using it I really liked its fast connectivity, fast speed without any problem of disconnection in the middle, and of course customer care service is well appreciated.`,
    author: "Anmol Bansal",
    align: "left" as const,
  },
  {
    id: "prakhar",
    rating: 5,
    text: `If you are in Lucknow and want internet without any hassle, go for Tachyon immediately. 1st Fiber Technology in Lucknow with blazing fast speed. Got the active connection within 24 hrs of booking.`,
    author: "Prakhar Mohan",
    align: "right" as const,
  },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────

function StarRating({
  count = 5,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-5 w-5 fill-amber-400 text-amber-400"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeIn, delay },
  },
});

const sideCardVariants = {
  hidden: (align: "left" | "right") => ({
    opacity: 0,
    x: align === "left" ? -32 : 32,
  }),
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeIn },
  },
};

// ─── Stars Background ─────────────────────────────────────────────────────────

const STAR_POSITIONS = [
  { top: "8%", left: "6%" },
  { top: "4%", left: "23%" },
  { top: "14%", left: "47%" },
  { top: "6%", left: "71%" },
  { top: "18%", left: "88%" },
  { top: "38%", left: "3%" },
  { top: "52%", left: "18%" },
  { top: "44%", left: "60%" },
  { top: "61%", left: "82%" },
  { top: "72%", left: "35%" },
  { top: "80%", left: "90%" },
  { top: "88%", left: "12%" },
  { top: "92%", left: "55%" },
  { top: "76%", left: "72%" },
  { top: "30%", left: "94%" },
];

function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {STAR_POSITIONS.map((pos, i) => (
        <span
          key={i}
          className="absolute h-[2px] w-[2px] rounded-full bg-white opacity-50"
          style={{ top: pos.top, left: pos.left }}
        />
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gray-50 px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Starfield */}
      <StarField />

      <div className="relative mx-auto max-w-5xl">
        {/* Eyebrow */}
        <motion.p
          variants={fadeUp(0)}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mb-4 text-[11.5px] font-bold uppercase tracking-[3px] text-[#F57C00]"
        >
          Our Reviews from Google and Facebook
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={fadeUp(0.1)}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mb-10 font-['Playfair_Display',serif] text-[clamp(28px,5vw,58px)] font-bold leading-tight tracking-tight text-gray-900"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          What Our <span className="text-[#F57C00]">Customers</span> Say
        </motion.h2>

        {/* ── Featured Review ── */}
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mx-auto mb-16 max-w-3xl"
        >
          <StarRating className="mb-5 justify-center" />

          <p className="mb-5 text-[clamp(13px,1.5vw,15.5px)] italic leading-[1.9] text-gray-600">
            &ldquo;{featuredReview.text}&rdquo;
          </p>

          <span className="text-[15px] font-bold text-[#F57C00]">
            {featuredReview.author}
          </span>
        </motion.div>

        {/* ── Divider line ── */}
        <motion.div
          variants={fadeUp(0.3)}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          className="mx-auto mb-14 h-px w-24 bg-white/10"
        />

        {/* ── Two-column reviews ── */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-14">
          {sideReviews.map((review) => (
            <motion.div
              key={review.id}
              custom={review.align}
              variants={sideCardVariants}
              initial="hidden"
              animate={isInView ? "show" : "hidden"}
              className={`${
                review.align === "right"
                  ? "text-right sm:text-right"
                  : "text-left"
              }`}
            >
              <StarRating
                className={`mb-4 ${
                  review.align === "right"
                    ? "justify-start sm:justify-end"
                    : "justify-start"
                }`}
              />

              <p className="mb-4 text-[clamp(12.5px,1.3vw,14.5px)] italic leading-[1.85] text-text-gray-600">
                &ldquo;{review.text}&rdquo;
              </p>

              <span className="text-[14px] font-bold text-[#F57C00]">
                {review.author}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

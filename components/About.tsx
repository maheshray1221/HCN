"use client";

import { easeOut, motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Play, Leaf, FlaskConical, Package } from "lucide-react";

/* ─── Animation helpers ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, delay, ease: easeOut },
});

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5, delay, ease: easeOut },
});

/* ─── Arrow button (circle) ─── */
function CircleArrow({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-gray-900 shadow-sm flex-shrink-0 ${className}`}
    >
      <ArrowUpRight size={15} strokeWidth={2.2} />
    </span>
  );
}

/* ─── Tag pill ─── */
function Tag({ label, Icon }: { label: string; Icon: React.ElementType }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
      <Icon size={11} />
      {label}
    </span>
  );
}

/* ─── Hashtag pill (video section) ─── */
function HashTag({ label }: { label: string }) {
  return (
    <span className="inline-block rounded-full bg-black/30 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-medium text-white/90">
      {label}
    </span>
  );
}

export default function AboutSection() {
  return (
    <section className="w-full bg-white px-4 sm:px-6 md:px-10 lg:px-16 py-12 md:py-16 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* ══ TOP: Heading + Description row ══ */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <motion.h1
            {...fadeUp(0)}
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-950 leading-[1.05] max-w-md"
          >
            Discover What<br />Moves You <span className="text-[#F5A623]">Naturally</span>.
          </motion.h1>

          <motion.p
            {...fadeIn(0.15)}
            className="text-sm text-gray-500 leading-relaxed max-w-[220px] sm:text-right sm:pt-1"
          >
            From daily essentials to timeless tools, explore eco-friendly products
            that care for you and the planet.
          </motion.p>
        </div>

        {/* ══ GRID BLOCK ══ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

          {/* ── Col 1: 3 text cards ── */}
          <div className="flex flex-col gap-3">
            {/* Card 1 – dark */}
            <motion.div
              {...fadeUp(0.1)}
              className="group relative flex flex-col justify-between rounded-2xl bg-[#e8e8df] p-5 cursor-pointer hover:bg-[#ddddd4] transition-colors duration-200"
              style={{ minHeight: 130 }}
            >
              <p className="text-base font-semibold text-gray-800 leading-snug">
                Why We Do What We Do.
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm font-medium text-gray-700">Learn More</span>
                <CircleArrow />
              </div>
            </motion.div>

            {/* Card 2 – warm beige */}
            <motion.div
              {...fadeUp(0.18)}
              className="group relative flex items-center justify-between rounded-2xl bg-[#f5efe6] px-5 py-5 cursor-pointer hover:bg-[#ede5d8] transition-colors duration-200"
              style={{ minHeight: 90 }}
            >
              <p className="text-base font-semibold text-gray-800 leading-snug">
                Giving Back<br />to the Earth.
              </p>
              <ArrowRight size={18} className="text-gray-500 flex-shrink-0" strokeWidth={2} />
            </motion.div>

            {/* Card 3 – soft peach */}
            <motion.div
              {...fadeUp(0.26)}
              className="group relative flex items-center justify-between rounded-2xl bg-[#faeee6] px-5 py-5 cursor-pointer hover:bg-[#f2e3d5] transition-colors duration-200"
              style={{ minHeight: 90 }}
            >
              <p className="text-base font-semibold text-gray-800 leading-snug">
                Practical Steps for<br />a Greener Life.
              </p>
              <ArrowRight size={18} className="text-gray-500 flex-shrink-0" strokeWidth={2} />
            </motion.div>
          </div>

          {/* ── Col 2: Large image card ── */}
          <motion.div
            {...fadeUp(0.2)}
            className="group relative rounded-2xl overflow-hidden cursor-pointer"
            style={{ minHeight: 320 }}
          >
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1589261820052-f9b9075c186c?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

            {/* Tag top-left */}
            <div className="absolute top-3 left-3">
              <Tag label="Eco-Tools" Icon={Leaf} />
            </div>

            {/* Bottom label + arrow */}
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <p className="text-white font-bold text-lg leading-snug">
                Crafted for a<br />Greener Life.
              </p>
              <CircleArrow />
            </div>
          </motion.div>

          {/* ── Col 3: Two stacked image cards ── */}
          <div className="flex flex-col gap-3">
            {/* Top image card */}
            <motion.div
              {...fadeUp(0.28)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer flex-1"
              style={{ minHeight: 155 }}
            >
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://plus.unsplash.com/premium_photo-1670213786006-8a1458a20715?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              <div className="absolute top-3 left-3">
                <Tag label="Eco-Chemistry" Icon={FlaskConical} />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <p className="text-white font-bold text-base leading-snug">
                  Science Meets<br />Sustainability.
                </p>
                <CircleArrow />
              </div>
            </motion.div>

            {/* Bottom image card */}
            <motion.div
              {...fadeUp(0.36)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer flex-1"
              style={{ minHeight: 155 }}
            >
              <div
                className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              <div className="absolute top-3 left-3">
                <Tag label="Eco-Products" Icon={Package} />
              </div>

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                <p className="text-white font-bold text-base leading-snug">
                  Pure, Gentle,<br />Sustainable.
                </p>
                <CircleArrow />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ══ BOTTOM: Video + Text card ══ */}
        <motion.div
          {...fadeUp(0.3)}
          className="grid grid-cols-1 sm:grid-cols-2 rounded-2xl overflow-hidden"
          style={{ minHeight: 220 }}
        >
          {/* Left: Video thumbnail */}
          <div className="group relative cursor-pointer" style={{ minHeight: 240 }}>
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1700318092011-6e4666e94ab5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
              }}
            />
            <div className="absolute inset-0 bg-black/30" />

           

            {/* Hashtags bottom */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
              {[
                "#EcoTools",
                "#BackToNature",
                "#EscapeTheOrdinary",
                "#WanderWithoutLimits",
                "#NatureHealing",
                "#WildAndFree",
              ].map((tag) => (
                <HashTag key={tag} label={tag} />
              ))}
            </div>
          </div>

          {/* Right: Text content – sage green */}
          <div className="bg-[#F5A623] px-7 py-8 sm:py-10 flex flex-col justify-between">
            <div>
              <motion.h2
                {...fadeUp(0.38)}
                className="text-3xl sm:text-4xl font-black text-gray-900 leading-[1.1] tracking-tight"
              >
                Make Everyday<br />Sustainable, Beautiful,<br />and Simple
              </motion.h2>

              <motion.p
                {...fadeIn(0.45)}
                className="mt-4 text-sm text-gray-700 leading-relaxed max-w-xs"
              >
                Ready to live better for the planet? Explore our curated collection of eco-friendly
                tools, natural solutions, and sustainable essentials. Make small changes today that
                create a lasting impact tomorrow.
              </motion.p>
            </div>

            <motion.button
              {...fadeUp(0.5)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-gray-800 bg-transparent px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-200"
            >
              Browse Eco Favorites
              <ArrowUpRight size={15} strokeWidth={2.2} />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
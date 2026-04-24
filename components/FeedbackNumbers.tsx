"use client"

import { motion, AnimatePresence, useInView, easeIn } from "framer-motion";
function FeedbackNumbers() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={ { opacity: 1, y: 0 } }
      transition={{ duration: 0.45, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="bg-gray-900 mx-auto w-full h-100 md:h-60 flex-none pt-[12%]  md:pt-0 text-center  md:flex md:items-center md:justify-around"
    >
      <div>
        <h2 className="text-3xl md:text-5xl text-[#F57C00]">1000+</h2>
        <br />
        <p className="text-base text-gray-500">HAPPY CUSTOMERS</p>
      </div>
      <div className="pt-8 md:pt-0">
        <h2 className="text-3xl md:text-5xl text-[#F57C00]">25+</h2>
        <br />
        <p className="text-base text-gray-500">ENTERPRISE CLIENTS</p>
      </div>
      <div className="pt-8 md:pt-0">
        <h2 className="text-3xl md:text-5xl text-[#F57C00]">5+</h2>
        <br />
        <p className="text-base text-gray-500">YEARS EXPERIENCE</p>
      </div>
    </motion.div>
  );
}

export default FeedbackNumbers;

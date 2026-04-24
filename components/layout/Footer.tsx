"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ChevronUp,
  //   Linkedin,
  Play,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const footerLinks = [
  "Network Alliance",
  "Installation Status",
  "Login for Dealers",
  "Careers",
  "Blog",
  "FAQ",
];

export default function PremiumFooter() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-gray-950 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.15)_2px,_transparent_2px)] bg-[length:24px_24px]" />
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-8">About</h3>

              <p className="text-white/70 leading-8 text-base">
                HCN Cinema & Network Solutions provides high-speed broadband,
                OFC network services, Cable TV, IPTV, Lease Line, enterprise
                connectivity, silent generators, and premium wedding planning
                services in Jim Corbett National Park.
              </p>

              <div className="flex items-center gap-4 mt-8">
                <Link
                  href="#"
                  className="h-12 w-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:text-[#F57C00] hover:bg-white/10 transition"
                >
                  <Play className="h-5 w-5" />
                </Link>

                <Link
                  href="#"
                  className="h-12 w-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:text-[#F57C00] hover:bg-white/10 transition"
                >
                  f
                </Link>
                <Link
                  href="#"
                  className="h-12 w-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:text-[#F57C00] hover:bg-white/10 transition"
                >
                  in
                </Link>
              </div>
            </motion.div>

            {/* Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="mx-0 md:mx-auto"
            >
              <h3 className="text-2xl font-semibold mb-8">Links</h3>

              <div className="space-y-5">
                {footerLinks.map((link, index) => (
                  <Link
                    key={index}
                    href="#"
                    className="block text-white/70 hover:text-[#F57C00] transition duration-300"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-8">Contact Us</h3>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <MapPin className="h-5 w-5 text-pink-500 mt-1 shrink-0" />
                  <p className="text-white/70 leading-8">
                    HCN Cinema & Internet Network
                    <br />
                    Jim Corbett Road, Ramnagar
                    <br />
                    Uttarakhand, India
                  </p>
                </div>

                <div className="flex gap-4">
                  <Mail className="h-5 w-5 text-pink-500 mt-1 shrink-0" />
                  <p className="text-white/70">support@hcncinema.in</p>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-5 w-5 text-pink-500 mt-1 shrink-0" />
                  <p className="text-white/70">+91 98375 77674</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/50">
              © 2026 HCN Cinema. All Rights Reserved.
            </p>

            <button
              onClick={scrollToTop}
              className="absolute left-1/2 -translate-x-1/2 -top-6 h-14 w-14 rounded-none bg-[#F57C00] hover:bg-orange-500 transition flex items-center justify-center shadow-lg"
            >
              <ChevronUp className="h-6 w-6 text-white" />
            </button>

            <div />
          </div>
        </div>
      </div>
    </footer>
  );
}

// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Broadband", href: "/" },
  { label: "Cable TV",  href: "/cable-tv" },
  { label: "Services",  href: "/services" },
  { label: "Contact",   href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <>
      {/* Top accent bar */}
      <div className="h-[3px] w-full bg-indigo-600" />

      <header
        className={cn(
          "sticky top-0 z-50 w-full border-b border-slate-200 bg-white transition-shadow duration-300",
          scrolled && "shadow-sm"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.4 }}
            >
              <Menu className="h-5 w-5 text-slate-700 group-hover:text-indigo-600 transition-colors" />
            </motion.div>
            <span className="text-[17px] font-bold tracking-tight text-slate-900">
              HCN Cinema
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={label}>
                  <Link
                    href={href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150",
                      isActive
                        ? "text-orange-500"
                        : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                    )}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-lg bg-orange-50"
                        style={{ zIndex: -1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Button
              asChild
              className="rounded-full bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_2px_12px_rgba(249,115,22,0.3)] hover:bg-orange-600 hover:-translate-y-0.5 hover:shadow-[0_4px_18px_rgba(249,115,22,0.4)] active:scale-[0.97] transition-all duration-200"
            >
              <Link href="/connect">
                <Wifi className="mr-2 h-4 w-4" />
                Get Connection
              </Link>
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden rounded-md p-2 text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
            >
              <ul className="flex flex-col gap-1 px-4 py-3">
                {navLinks.map(({ label, href }, i) => {
                  const isActive = pathname === href;
                  return (
                    <motion.li
                      key={label}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.06, duration: 0.25 }}
                    >
                      <Link
                        href={href}
                        className={cn(
                          "block rounded-lg px-4 py-3 text-[15px] font-medium transition-colors",
                          isActive
                            ? "bg-orange-50 text-orange-500"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        {label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="px-4 pb-5">
                <Button
                  asChild
                  className="w-full rounded-xl bg-orange-500 py-3 text-[15px] font-semibold text-white hover:bg-orange-600 transition-colors"
                >
                  <Link href="/connect">
                    <Wifi className="mr-2 h-4 w-4" />
                    Get Connection
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
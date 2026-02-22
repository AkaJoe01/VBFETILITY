"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current: number) => {
    if (typeof current === "number") {
      let direction = current - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
          // Auto-close mobile menu when scrolling down
          setMobileMenuOpen(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex flex-col w-[95%] max-w-7xl fixed top-2 inset-x-0 mx-auto dark:bg-black bg-white shadow-lg z-[5000] rounded-3xl md:rounded-full overflow-hidden border border-gray-100 dark:border-white/[0.2]",
          className
        )}
      >
        <div className="flex px-6 py-3 items-center justify-between w-full">
          <Link href="/" className="flex items-center shrink-0" onClick={() => setMobileMenuOpen(false)}>
            <Image 
              src="/images/vb-logo.png" 
              alt="VB Fertility Logo" 
              width={140} 
              height={42} 
              className="h-8 md:h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((navItem: any, idx: number) => (
              <Link
                key={`link=${idx}`}
                href={navItem.link}
                className={cn(
                  "relative dark:text-neutral-50 items-center flex space-x-2 text-neutral-600 dark:hover:text-neutral-300 hover:text-blue-600 transition-colors font-medium text-sm lg:text-base"
                )}
              >
                <span>{navItem.name}</span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4 shrink-0">
            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <a href="tel:+1234567890" className="flex items-center text-neutral-600 hover:text-blue-600 transition-colors">
                <Phone className="w-5 h-5 mr-1.5 text-blue-600" />
                <span className="text-sm font-semibold">Call Us</span>
              </a>
              <Link href="/book-appointment" className="border text-sm font-semibold relative border-neutral-200 dark:border-white/[0.2] text-white bg-blue-600 px-5 py-2.5 rounded-full overflow-hidden hover:bg-blue-700 transition flex items-center shrink-0">
                <span>Book Consult</span>
                <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-blue-200 to-transparent h-px" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <button 
              className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none z-50 rounded-full hover:bg-gray-50 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span 
                animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-blue-900 block rounded-full"
              />
              <motion.span 
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-5 h-0.5 bg-blue-900 block rounded-full"
              />
              <motion.span 
                animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-blue-900 block rounded-full"
              />
            </button>
          </div>
        </div>

        {/* Mobile Animated Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden w-full bg-white dark:bg-black border-t border-gray-100"
            >
              <div className="flex flex-col px-6 py-4 space-y-4">
                {navItems.map((navItem: any, idx: number) => (
                  <Link
                    key={`mobile-link=${idx}`}
                    href={navItem.link}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center space-x-3 text-lg font-medium text-neutral-700 dark:text-neutral-200 hover:text-blue-600 active:text-blue-700 transition-colors p-2 rounded-lg hover:bg-blue-50/50"
                  >
                    <span className="text-blue-600">{navItem.icon}</span>
                    <span>{navItem.name}</span>
                  </Link>
                ))}
                
                <div className="pt-4 mt-2 border-t border-gray-100 flex flex-col space-y-3">
                  <a href="tel:+1234567890" className="flex items-center justify-center space-x-2 text-neutral-700 font-semibold p-3 rounded-xl border border-gray-200">
                    <Phone className="w-5 h-5 text-blue-600" />
                    <span>Call Us Now</span>
                  </a>
                  <Link 
                    href="/book-appointment" 
                    onClick={() => setMobileMenuOpen(false)}
                    className="bg-blue-600 text-white font-semibold text-center py-3 rounded-xl hover:bg-blue-700 transition shadow-md"
                  >
                    Book A Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

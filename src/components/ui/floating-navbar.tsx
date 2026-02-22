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

  // Changing default to true to guarantee visibly rendering upon page load
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current: number) => {
    // Check if current is not undefined and is a number
    if (typeof current === "number") {
      let direction = current - scrollYProgress.getPrevious()!;

      // Setting visible to true here avoids the navbar completely hiding when user is at the top mapping
      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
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
          "flex w-[95%] max-w-7xl fixed top-2 inset-x-0 mx-auto border border-transparent dark:border-white/[0.2] rounded-full dark:bg-black bg-white shadow-lg z-[5000] px-6 py-3 items-center justify-between",
          className
        )}
      >
        <Link href="/" className="flex items-center shrink-0">
          <Image 
            src="/images/vb-logo.png" 
            alt="VB Fertility Logo" 
            width={140} 
            height={42} 
            className="h-8 md:h-10 w-auto object-contain"
            priority
          />
        </Link>

        <div className="flex items-center space-x-4 md:space-x-8">
          {navItems.map((navItem: any, idx: number) => (
            <Link
              key={`link=${idx}`}
              href={navItem.link}
              className={cn(
                "relative dark:text-neutral-50 items-center flex space-x-2 text-neutral-600 dark:hover:text-neutral-300 hover:text-blue-600 transition-colors font-medium text-sm lg:text-base"
              )}
            >
              <span className="block lg:hidden">{navItem.icon}</span>
              <span className="hidden lg:block">{navItem.name}</span>
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4 shrink-0">
          <a href="tel:+1234567890" className="hidden lg:flex items-center text-white hover:text-blue-600 transition-colors">
            <Phone className="w-5 h-5 mr-1.5" />
            <span className="text-sm font-semibold">Call Us</span>
          </a>
          <Link href="/book-appointment" className="border text-sm font-semibold relative border-neutral-200 dark:border-white/[0.2] text-white bg-blue-600 px-5 py-2.5 rounded-full overflow-hidden hover:bg-blue-700 transition flex items-center shrink-0">
            <span>Book Consult</span>
            <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-blue-200 to-transparent h-px" />
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

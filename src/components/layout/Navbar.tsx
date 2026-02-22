"use client";

import React from 'react';
import { FloatingNav } from '@/components/ui/floating-navbar';
import { Home, User, Stethoscope, Activity, HelpCircle } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { name: "Home", link: "/", icon: <Home className="h-4 w-4 text-neutral-600 dark:text-neutral-300" /> },
    { name: "About", link: "/about", icon: <User className="h-4 w-4 text-neutral-600 dark:text-neutral-300" /> },
    { name: "Specialists", link: "/specialists", icon: <Stethoscope className="h-4 w-4 text-neutral-600 dark:text-neutral-300" /> },
    { name: "Treatments", link: "/treatments/ivf", icon: <Activity className="h-4 w-4 text-neutral-600 dark:text-neutral-300" /> },
    { name: "FAQ", link: "/faq", icon: <HelpCircle className="h-4 w-4 text-neutral-600 dark:text-neutral-300" /> },
  ];

  return <FloatingNav navItems={navItems} />;
}

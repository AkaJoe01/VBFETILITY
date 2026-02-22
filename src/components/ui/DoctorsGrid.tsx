"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Lead Reproductive Endocrinologist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    role: "Senior Embryologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Dr. Elena Rodriguez",
    role: "Fertility Specialist",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    role: "Male Fertility Expert",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
  },
];

export default function DoctorsGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".doctors-header", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });

      // Cards staggered entrance
      gsap.from(".doctor-card", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".doctors-grid",
          start: "top 85%",
        }
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="doctors-header flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl mb-6 md:mb-0">
            <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Expert Team</span>
            <h2 className="text-4xl md:text-5xl font-heading text-blue-900 leading-tight">
              World-Class Specialists <br /> Dedicated To You
            </h2>
          </div>
          <Link href="/specialists" className="hidden md:flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group">
            View All Experts
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="doctors-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doc) => (
            <div key={doc.id} className="doctor-card group cursor-pointer">
              <div className="relative h-80 w-full rounded-3xl overflow-hidden mb-6 shadow-sm group-hover:shadow-xl transition-all duration-300">
                <Image 
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{doc.name}</h3>
              <p className="text-gray-600">{doc.role}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-10 md:hidden text-center">
          <Link href="/specialists" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group">
            View All Experts
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
}

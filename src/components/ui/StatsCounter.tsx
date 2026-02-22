"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { id: 1, value: 75, suffix: "%", label: "IVF Success Rate", description: "For patients under 35" },
  { id: 2, value: 2000, suffix: "+", label: "Healthy Babies", description: "Delivered worldwide" },
  { id: 3, value: 15, suffix: "+", label: "Years Experience", description: "In reproductive medicine" },
  { id: 4, value: 50, suffix: "+", label: "Fertility Experts", description: "Dedicated to your care" },
];

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Counter Animation
      const targets = gsap.utils.toArray<HTMLElement>(".stat-number");
      
      targets.forEach((target) => {
        const endValue = parseFloat(target.dataset.value || "0");
        
        gsap.to(target, {
          innerHTML: endValue,
          duration: 2.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
          snap: { innerHTML: 1 },
          onUpdate() {
            target.innerHTML = Math.round(Number(target.innerHTML)) + (target.dataset.suffix || "");
          }
        });
      });

      // Fade in Animation
      gsap.from(".stat-card", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-blue-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="stat-card text-center p-6 border border-blue-800 rounded-3xl bg-blue-950/30 backdrop-blur-sm shadow-xl">
              <div 
                className="stat-number text-5xl font-heading text-white mb-2 font-bold"
                data-value={stat.value}
                data-suffix={stat.suffix}
              >
                0{stat.suffix}
              </div>
              <h3 className="text-xl text-blue-200 font-medium mb-1">{stat.label}</h3>
              <p className="text-sm text-blue-400">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

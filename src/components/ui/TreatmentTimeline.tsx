"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineSteps = [
  {
    day: "Day 1-10",
    title: "Ovarian Stimulation",
    description: "Daily injectable medications stimulate the ovaries to produce multiple mature eggs. We monitor progress via ultrasound and blood tests."
  },
  {
    day: "Day 12",
    title: "Egg Retrieval",
    description: "A minor outpatient procedure under light sedation to collect the mature eggs from the ovaries using ultrasound guidance."
  },
  {
    day: "Day 12-17",
    title: "Fertilization & Culture",
    description: "Eggs are fertilized with sperm in our state-of-the-art laboratory. Embryos develop in incubators for 3 to 5 days while being constantly monitored."
  },
  {
    day: "Day 17/18",
    title: "Preimplantation Genetic Testing",
    description: "(Optional) Embryos can be biopsied and tested for chromosomal abnormalities to ensure only the healthiest are selected."
  },
  {
    day: "Day 18-20 or Next Cycle",
    title: "Embryo Transfer",
    description: "The healthiest embryo is carefully transferred into the uterus. This is a simple procedure requiring no anesthesia."
  },
  {
    day: "Day 30-34",
    title: "Pregnancy Test",
    description: "Approximately 12-14 days after transfer, a blood test (beta hCG) is performed to confirm pregnancy."
  }
];

export default function TreatmentTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const line = document.querySelector(".timeline-line-fill") as HTMLElement;
      
      // Animate line drawing
      gsap.to(line, {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        }
      });

      // Animate steps fading in
      const steps = gsap.utils.toArray<HTMLElement>(".timeline-step");
      steps.forEach((step) => {
        gsap.from(step, {
          opacity: 0,
          x: step.classList.contains("md:flex-row-reverse") ? 50 : -50,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="max-w-4xl mx-auto relative py-12">
      
      {/* Central Line Background */}
      <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 rounded-full md:-translate-x-1/2"></div>
      
      {/* Central Line Animated Fill */}
      <div className="timeline-line-fill absolute left-[28px] md:left-1/2 top-0 w-1 bg-blue-600 rounded-full md:-translate-x-1/2 h-0"></div>

      <div className="space-y-12">
        {timelineSteps.map((step, index) => (
          <div 
            key={index} 
            className={`timeline-step relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
          >
            {/* Dot Node */}
            <div className={`absolute left-[16px] md:left-1/2 w-7 h-7 bg-white border-4 border-blue-600 rounded-full z-10 md:-translate-x-1/2 mt-1 md:mt-0 shadow-md ring-4 ring-white`}></div>
            
            <div className={`pl-16 md:pl-0 w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
              <span className="text-sm font-bold text-blue-600 uppercase tracking-wider block mb-1">{step.day}</span>
              <h4 className="text-2xl font-heading font-semibold text-gray-900 mb-2">{step.title}</h4>
              <p className="text-gray-600 leading-relaxed bg-white/80 p-4 rounded-xl shadow-sm border border-gray-50 md:bg-transparent md:p-0 md:shadow-none md:border-none">
                {step.description}
              </p>
            </div>
            
          </div>
        ))}
      </div>

    </div>
  );
}

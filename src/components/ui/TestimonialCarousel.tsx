"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    text: "After three years of trying, VB Fertility Center gave us the miracle we always prayed for. The staff treated us like family, and Dr. Johnson was incredibly supportive throughout our IVF journey.",
    author: "Sarah & Mark",
    treatment: "IVF Success",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    text: "I froze my eggs at 32. The process was explained so clearly, and the facility felt more like a luxury spa than a clinic. I feel so much peace of mind knowing I have options for the future.",
    author: "Elena T.",
    treatment: "Egg Freezing",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    text: "The male fertility specialists here are top-notch. They handled our case with extreme discretion and professionalism. Today, we are proud parents of a beautiful baby boy.",
    author: "David L.",
    treatment: "Male Fertility / ICSI",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop"
  }
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNext = () => {
    gsap.to(contentRef.current, {
      opacity: 0,
      x: -20,
      duration: 0.2,
      onComplete: () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        gsap.to(contentRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" });
      }
    });
  };

  const handlePrev = () => {
    gsap.to(contentRef.current, {
      opacity: 0,
      x: 20,
      duration: 0.2,
      onComplete: () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
        gsap.to(contentRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" });
      }
    });
  };

  return (
    <section ref={sectionRef} className="py-24 bg-green-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Success Stories</span>
          <h2 className="text-4xl md:text-5xl font-heading text-blue-900 leading-tight">
            Miracles Made <br className="hidden sm:block"/> Every Day
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative bg-white rounded-[40px] shadow-xl p-8 sm:p-12 lg:p-16">
          <Quote className="absolute top-8 left-8 sm:top-12 sm:left-12 w-16 h-16 text-blue-100 opacity-50" />
          
          <div ref={contentRef} className="relative z-10 flex flex-col items-center text-center">
            <p className="text-xl sm:text-2xl text-gray-700 leading-relaxed font-medium mb-10 min-h-[140px] italic">
              "{testimonials[currentIndex].text}"
            </p>
            
            <div className="flex items-center flex-col mt-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-white shadow-md">
                <Image 
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].author}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="font-heading font-semibold text-gray-900 text-lg">{testimonials[currentIndex].author}</h4>
              <p className="text-green-600 text-sm font-medium">{testimonials[currentIndex].treatment}</p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center flex-row space-x-4 mt-12 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:mt-0 sm:left-6 sm:right-6 sm:justify-between pointer-events-none">
            <button 
              onClick={handlePrev}
              className="pointer-events-auto w-12 h-12 rounded-full bg-white border border-gray-100 shadow-lg flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors sm:-ml-6"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={handleNext}
              className="pointer-events-auto w-12 h-12 rounded-full bg-white border border-gray-100 shadow-lg flex items-center justify-center text-blue-600 hover:bg-blue-50 transition-colors sm:-mr-6"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import gsap from "gsap";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(".hero-text-anim", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.2
      })
      .from(".hero-image-anim", {
        scale: 1.05,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
      }, "-=1.0"); // Start slightly before text finishes
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full min-h-[90vh] flex items-center bg-blue-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="max-w-2xl">
            <div className="hero-text-anim inline-flex items-center space-x-2 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full mb-6 text-blue-800 text-sm font-medium border border-blue-100 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
              <span>Lagos' Premier Fertility Institute</span>
            </div>
            
            <h1 className="hero-text-anim text-5xl sm:text-6xl lg:text-7xl font-heading text-blue-900 leading-tight mb-6">
              Your Journey to <br className="hidden sm:block" />
              <span className="text-blue-600">Parenthood</span> Begins Here
            </h1>
            
            <p className="hero-text-anim text-xl text-gray-700 mb-8 leading-relaxed max-w-lg">
              World-class IVF, IUI, and fertility preservation with compassionate, personalized care designed to help your family grow.
            </p>
            
            <div className="hero-text-anim flex flex-col sm:flex-row gap-4">
              <Link 
                href="/book-appointment" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl shadow-blue-600/20 flex items-center justify-center text-lg group"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Book Consultation
              </Link>
              <Link 
                href="/treatments/ivf" 
                className="bg-white hover:bg-gray-50 text-blue-900 border border-gray-200 px-8 py-4 rounded-full font-medium transition-colors flex items-center justify-center text-lg group"
              >
                Explore Treatments
                <ArrowRight className="w-5 h-5 ml-2 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="hero-image-anim relative h-[500px] lg:h-[700px] w-full rounded-2xl lg:rounded-[40px] overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1532938911079-1b06ac7ce228?q=80&w=2000&auto=format&fit=crop"
              alt="Caring fertility doctor holding specialized medical equipment"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent mix-blend-multiply"></div>
            
            {/* Floating Achievement Card */}
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-auto bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 text-green-600 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-xl">
                  75%
                </div>
                <div>
                  <p className="text-gray-900 font-bold">High Success Rate</p>
                  <p className="text-sm text-gray-600">In IVF procedures for women under 35</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -translate-y-1/4 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 w-[600px] h-[600px] bg-green-50/50 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </section>
  );
}

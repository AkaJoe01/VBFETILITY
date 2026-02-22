"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What is the very first step in the IVF process?",
    answer: "The first step is a comprehensive consultation and fertility assessment. This involves reviewing your medical history, performing blood tests to check hormone levels, and conducting an ultrasound to evaluate ovarian reserve."
  },
  {
    question: "How long does a typical IVF cycle take?",
    answer: "A standard IVF cycle generally takes about 4 to 6 weeks from the start of medication to the pregnancy test. However, this varies depending on your specific protocol and whether you choose fresh or frozen embryo transfer."
  },
  {
    question: "Do you offer financing or flexible payment plans?",
    answer: "Yes, we believe financial barriers shouldn't prevent you from growing your family. Our financial coordinators will help you navigate insurance coverage and explain our flexible, multi-cycle financing options."
  },
  {
    question: "What is your success rate for women over 35?",
    answer: "Success rates vary based on individual circumstances and the specific age bracket. However, VB Fertility maintains success rates consistently above the national average across all age groups, bolstered by our use of advanced technologies like PGT-A."
  }
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".faq-item-anim", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        <div className="text-center mb-16 faq-item-anim">
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Answers & Support</span>
          <h2 className="text-4xl md:text-5xl font-heading text-blue-900 leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="faq-item-anim border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50 hover:bg-white transition-colors cursor-pointer"
              onClick={() => toggleAccordion(index)}
            >
              <div className="p-6 flex justify-between items-center sm:px-8">
                <h3 className="font-heading font-semibold text-lg text-blue-900 pr-8">{faq.question}</h3>
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center transition-transform duration-300 ${openIndex === index ? "bg-blue-600 rotate-180" : "bg-white border border-gray-200"}`}>
                  <ChevronDown className={`w-5 h-5 ${openIndex === index ? "text-white" : "text-blue-600"}`} />
                </div>
              </div>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <div className="px-6 pb-6 sm:px-8 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

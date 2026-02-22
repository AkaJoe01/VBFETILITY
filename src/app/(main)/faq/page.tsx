"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What is the very first step in starting fertility treatment?",
    answer: "The first step is scheduling a consultation with one of our specialists. During this initial visit, we'll review your medical history, discuss your goals, and outline a diagnostic testing plan to understand your unique situation before recommending any treatments."
  },
  {
    question: "Does insurance cover fertility treatments like IVF?",
    answer: "Coverage varies drastically depending on your individual insurance provider and plan. Many plans cover initial consultations and diagnostic testing, but may not cover assisted reproductive technologies like IVF. We have financial counselors on-site to help you understand your benefits and explore financing options."
  },
  {
    question: "How long does a typical IVF cycle take?",
    answer: "A standard IVF cycle typically takes about 4 to 6 weeks from the beginning of medication to the egg retrieval and embryo transfer. However, specific timelines can vary depending on your unique protocols and whether you opt for PGT (genetic screening) or frozen embryo transfers."
  },
  {
    question: "Are there age limits for receiving IVF?",
    answer: "While we do not have a strict universal age limit, success rates naturally decline with age. Generally, we perform IVF with a woman's own eggs up to age 43-45, depending on ovarian reserve testing. We also offer donor egg programs for patients who need them."
  },
  {
    question: "Is it safe to exercise during fertility treatments?",
    answer: "Light to moderate exercise is generally safe and encouraged during early stages of treatment. However, as your ovaries expand during stimulation (prior to egg retrieval), we strongly advise avoiding high-impact activities or heavy lifting to prevent complications like ovarian torsion."
  },
  {
    question: "What are the restrictions or requirements for sperm analysis?",
    answer: "For the most accurate semen analysis, we typically require 2 to 5 days of ejaculatory abstinence prior to providing the sample. Avoiding hot tubs, saunas, and excessive alcohol leading up to the test is also recommended."
  }
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen pt-20 bg-gray-50/50">
      <section className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-heading mb-6 tracking-tight">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Find clear, expert answers to the most common questions regarding fertility treatments, testing, and care at VB Fertility Clinic.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 container mx-auto max-w-4xl">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'border-blue-300 shadow-md' : 'border-gray-200 shadow-sm hover:border-blue-200'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-heading font-semibold text-lg text-blue-900 pr-8">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-blue-600 flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 pt-2 text-gray-700 leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 text-center border-t border-gray-200 bg-white">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-6">Still have questions?</h2>
          <p className="text-lg text-gray-700 mb-8">Our expert patient care team is here to help you navigate your journey.</p>
          <Link href="/contact" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl group">
            Contact Support Team
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}

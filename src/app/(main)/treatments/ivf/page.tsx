import { Metadata } from "next";
import TreatmentTimeline from "@/components/ui/TreatmentTimeline";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "In Vitro Fertilization (IVF) | Treatments | VB Fertility Clinic",
  description: "Explore our comprehensive IVF treatment programs at VB Fertility Clinic, offering advanced technology and high success rates.",
};

export default function IVFPage() {
  return (
    <main className="min-h-screen pt-24 bg-white">
      {/* Hero */}
      <section className="bg-blue-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">In Vitro Fertilization (IVF)</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            State-of-the-art reproductive science combined with personalized, empathetic care to help you achieve your dream of parenthood.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 px-4 container mx-auto max-w-4xl">
        <h2 className="text-3xl font-heading text-blue-900 mb-6">What is IVF?</h2>
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          In Vitro Fertilization (IVF) is one of the most effective and widely used assisted reproductive technologies. It involves combining eggs and sperm outside the body in a specialized laboratory where embryo development is closely monitored by expert embryologists.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          At VB Fertility Clinic, our IVF lab is equipped with the latest incubators, air purification systems, and micromanipulation tools, giving your embryos the optimal environment to grow before being carefully transferred to the uterus.
        </p>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-heading text-blue-900 mb-4">The IVF Journey Step-by-Step</h2>
            <p className="text-gray-600">
              Understanding the process is the first step toward feeling confident and prepared. Here is a general timeline of what to expect during a typical IVF cycle.
            </p>
          </div>
          
          <TreatmentTimeline />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-6">Ready to Learn More?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Every patient's protocol is unique. Schedule a consultation to discuss how IVF might fit into your family-building plans.
          </p>
          <Link href="/book-appointment" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg hover:shadow-xl group text-lg">
            Consult a Specialist
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

    </main>
  );
}

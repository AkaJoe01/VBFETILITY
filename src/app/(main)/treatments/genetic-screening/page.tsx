import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Dna, ShieldCheck, Microscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Genetic Screening (PGT-A) | VB Fertility Clinic",
  description: "Preimplantation genetic testing services to ensure embryo health and improve pregnancy success rates.",
};

export default function GeneticScreeningPage() {
  return (
    <main className="min-h-screen pt-20 bg-white">
      <section className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">Advanced Diagnostics</span>
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Preimplantation Genetic Testing</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Enhance your chances of a healthy pregnancy by screening embryos for genetic abnormalities before transfer.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-heading text-blue-900 mb-4">What is PGT?</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Preimplantation Genetic Testing (PGT) is a sophisticated procedure performed in conjunction with IVF. It allows our embryologists to analyze a small cluster of cells from an embryo to detect chromosomal abnormalities (PGT-A) or specific genetic diseases (PGT-M) prior to implantation in the uterus.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              By selecting the most genetically sound embryos, we significantly improve the likelihood of a successful implantation, reduce the risk of miscarriage, and help ensure the birth of a healthy baby.
            </p>
          </div>
          <div className="relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1579684453423-f84349ef60b0?q=80&w=800&auto=format&fit=crop"
              alt="Researcher viewing DNA on monitor"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-12 text-center">Benefits of Genetic Screening</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <ShieldCheck className="w-12 h-12 text-green-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Reduced Miscarriage Risk</h3>
              <p className="text-gray-600">Chromosomal abnormalities are a leading cause of miscarriage. Screening helps avoid transferring affected embryos.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Microscope className="w-12 h-12 text-green-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Higher Transfer Success</h3>
              <p className="text-gray-600">Selecting euploid (chromosomally normal) embryos drastically improves the implantation rate per transfer.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Dna className="w-12 h-12 text-green-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Prevent Genetic Disease</h3>
              <p className="text-gray-600">Couples carrying known single-gene disorders can use PGT-M to prevent passing these conditions to their children.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-6">Discover if PGT is Right For You</h2>
          <p className="text-lg text-gray-700 mb-8">Discuss your medical history and family goals with our specialists to see if genetic screening should be part of your IVF protocol.</p>
          <Link href="/book-appointment" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl group">
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}

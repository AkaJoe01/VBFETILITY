import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Activity, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Male Fertility Treatments | VB Fertility Clinic",
  description: "Comprehensive diagnostics and advanced treatments for male infertility factors at VB Fertility Clinic.",
};

export default function MaleFertilityPage() {
  return (
    <main className="min-h-screen pt-20 bg-white">
      <section className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">Andrology & Male Factors</span>
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Male Factor Infertility Care</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Did you know male factors account for up to 50% of infertility cases? We offer discreet, advanced solutions specializing in male reproductive health.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800&auto=format&fit=crop"
              alt="Medical professionals analyzing data"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-heading text-blue-900 mb-4">Precision Diagnostics & Advanced Treatments</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Male infertility often presents with no physical symptoms, making a comprehensive semen analysis an essential first step.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you are dealing with low sperm count (oligospermia), poor motility, or morphological issues, our state-of-the-art andrology lab and experienced urological specialists can help map out a successful path to fatherhood.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-12 text-center">Key Treatments & Procedures</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Search className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Semen Analysis</h3>
              <p className="text-gray-600">Comprehensive testing to evaluate volume, concentration, motility, and strict morphology mapping.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Activity className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">ICSI</h3>
              <p className="text-gray-600">Intracytoplasmic Sperm Injection allows us to select a single healthy sperm and inject it directly into the egg during IVF.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Users className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Sperm Retrieval (TESE/PESA)</h3>
              <p className="text-gray-600">Minimally invasive surgical procedures to retrieve sperm directly from the testicles in severe cases of male infertility.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-6">Take Control of Your Fertility</h2>
          <p className="text-lg text-gray-700 mb-8">Speak privately with our male fertility experts to discuss your options.</p>
          <Link href="/book-appointment" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl group">
            Schedule a Private Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}

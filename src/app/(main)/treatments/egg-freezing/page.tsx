import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Egg Freezing & Oocyte Cryopreservation | VB Fertility Clinic",
  description: "Preserve your fertility on your own terms. Learn about our advanced egg freezing and cryopreservation technologies.",
};

export default function EggFreezingPage() {
  return (
    <main className="min-h-screen pt-20 bg-white">
      
      {/* Hero Section */}
      <section className="bg-blue-900 text-white flex items-center justify-center text-center py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2000&auto=format&fit=crop"
            alt="Laboratory Freezing"
            fill
            className="object-cover"
          />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Egg Freezing (Oocyte Cryopreservation)</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Take control of your reproductive future. Advanced vitrification technology allows you to safely preserve your fertility until you are ready to build your family.
          </p>
        </div>
      </section>

      {/* Intro and Info Section */}
      <section className="py-24 px-4 container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          <div>
            <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Why Egg Freezing?</span>
            <h2 className="text-3xl font-heading text-blue-900 mb-6 leading-tight">Empowering Your Tomorrow</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              A woman's prime reproductive years often coincide with crucial periods of educational, professional, and personal growth. Egg freezing provides a reliable "pause button" on your biological clock.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Whether you are focusing on your career, haven't met the right partner, or are facing a medical treatment that may impact your fertility, our ultra-rapid freezing technique (vitrification) guarantees an exceptionally high survival rate down the line.
            </p>

            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Preserves egg quality at the age they are frozen.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Advanced vitrification prevents ice crystal formation.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-gray-700">Secure, highly-monitored long-term cryogenic storage.</span>
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-8 md:p-10 rounded-3xl border border-blue-100 relative">
            <h3 className="text-2xl font-heading text-blue-900 mb-6">The Process at a Glance</h3>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-blue-600 shadow shrink-0 absolute left-0 ml-0 md:ml-0 top-0"></div>
                <div className="w-full ml-12 mb-8">
                  <h4 className="font-heading font-semibold text-lg text-blue-900">1. Fertility Assessment</h4>
                  <p className="text-sm text-gray-600 mt-1">Ultrasound & baseline blood tests.</p>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-blue-600 shadow shrink-0 absolute left-0 ml-0 md:ml-0 top-0"></div>
                <div className="w-full ml-12 mb-8">
                  <h4 className="font-heading font-semibold text-lg text-blue-900">2. Ovarian Stimulation</h4>
                  <p className="text-sm text-gray-600 mt-1">10-14 days of hormone injections.</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-blue-600 shadow shrink-0 absolute left-0 ml-0 md:ml-0 top-0"></div>
                <div className="w-full ml-12 mb-8">
                  <h4 className="font-heading font-semibold text-lg text-blue-900">3. Egg Retrieval</h4>
                  <p className="text-sm text-gray-600 mt-1">A 15-minute minor outpatient procedure.</p>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-white bg-blue-600 shadow shrink-0 absolute left-0 ml-0 md:ml-0 top-0"></div>
                <div className="w-full ml-12 mb-2">
                  <h4 className="font-heading font-semibold text-lg text-blue-900">4. Vitrification & Storage</h4>
                  <p className="text-sm text-gray-600 mt-1">Rapid freezing & secure storage.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Box */}
      <section className="pb-24 px-4">
        <div className="container mx-auto max-w-4xl bg-blue-900 text-white rounded-[40px] p-12 text-center shadow-2xl overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-heading mb-6">Take the First Step Today</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-xl mx-auto">
              Schedule a baseline fertility assessment to check your ovarian reserve and discuss if egg freezing is right for you.
            </p>
            <Link href="/book-appointment" className="inline-flex items-center justify-center bg-white text-blue-900 hover:bg-gray-100 px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl group">
              Book a Consultation
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

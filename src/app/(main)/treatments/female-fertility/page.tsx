import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AlertCircle, HeartPulse, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Female Fertility Treatments | VB Fertility Clinic",
  description: "Specialized diagnostics and focused care plans for female infertility challenges at VB Fertility Clinic.",
};

export default function FemaleFertilityPage() {
  return (
    <main className="min-h-screen pt-20 bg-white">
      <section className="relative w-full py-32 px-4 flex items-center justify-center overflow-hidden bg-blue-900 text-white">
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Female Infertility Care</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Targeted treatments for conditions like PCOS, Endometriosis, and Tubal Factor Infertility. We focus on diagnosing the root cause to provide effective solutions.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Understanding The Challenges</span>
            <h2 className="text-3xl font-heading text-blue-900 mb-6 leading-tight">Common Conditions We Treat</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Female infertility can be caused by various structural, hormonal, or age-related factors. Our expert endocrinologists and surgeons are highly experienced in managing complex cases.
            </p>
            <ul className="space-y-6 mt-8">
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mr-4">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-semibold text-blue-900 mb-1">Polycystic Ovary Syndrome (PCOS)</h4>
                  <p className="text-gray-600">Managing hormonal imbalances and restoring ovulation through medication or lifestyle optimization.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mr-4">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-semibold text-blue-900 mb-1">Endometriosis</h4>
                  <p className="text-gray-600">Surgical or medical management to reduce inflammation and optimize the pelvic environment for conception.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mr-4">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-semibold text-blue-900 mb-1">Diminished Ovarian Reserve (DOR)</h4>
                  <p className="text-gray-600">Tailored stimulation protocols designed to safely maximize egg yield in Women with lower reserve.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
            <h3 className="text-2xl font-heading text-blue-900 mb-6">Our Approach</h3>
            <p className="text-gray-700 mb-6 leading-relaxed">
              We don't believe in a one-size-fits-all approach. Your treatment plan will be uniquely crafted based on your diagnostic results, age, and personal preferences.
            </p>
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
                <HeartPulse className="w-6 h-6 text-green-600 mr-4" />
                <span className="font-semibold text-gray-800">Ovulation Induction (OI)</span>
              </div>
              <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
                <Sparkles className="w-6 h-6 text-green-600 mr-4" />
                <span className="font-semibold text-gray-800">Minimally Invasive Surgery</span>
              </div>
              <div className="flex items-center p-4 bg-white rounded-xl shadow-sm">
                <Sparkles className="w-6 h-6 text-green-600 mr-4" />
                <span className="font-semibold text-gray-800">Advanced IVF Protocols</span>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-200">
              <Link href="/book-appointment" className="text-blue-600 font-bold hover:text-blue-800 flex items-center transition-colors">
                Book a Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

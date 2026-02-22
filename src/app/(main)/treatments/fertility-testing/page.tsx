import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Activity, Beaker, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Fertility Testing & Diagnostics | VB Fertility Clinic",
  description: "Start with answers. Comprehensive male and female reproductive health testing at VB Fertility Clinic.",
};

export default function TestingPage() {
  return (
    <main className="min-h-screen pt-20 bg-white">
      <section className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">First Steps</span>
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Comprehensive Fertility Diagnostics</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            True solutions begin with accurate answers. Our state-of-the-art diagnostic testing uncovers the full picture of your reproductive health.
          </p>
        </div>
      </section>

      <section className="py-24 px-4 container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[450px] w-full rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
              alt="Medical tests in laboratory"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-heading text-blue-900 mb-4">Empowering You With Knowledge</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              If you have been trying to conceive for over a year (or six months if over 35) without success, a comprehensive fertility evaluation is highly recommended.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              At VB Fertility, our diagnostic process is customized to your unique medical history. We utilize modern imaging and laboratory analyses to assess ovarian reserve, fallopian tube patency, uterine health, and male factor components.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-12 text-center">Standard Evaluation Procedures</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Beaker className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Hormonal Blood Panels</h3>
              <p className="text-gray-600">Measuring AMH, FSH, Estradiol, and Thyroid function to evaluate ovarian reserve and hormonal balance.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Activity className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Pelvic Ultrasound</h3>
              <p className="text-gray-600">A transvaginal ultrasound to assess the uterus, ovaries, and antral follicle count (AFC).</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <FileText className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">Semen Analysis</h3>
              <p className="text-gray-600">A detailed microscopic evaluation of sperm count, motility, and morphology.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-heading text-blue-900 mb-6">Stop Guessing, Start Testing</h2>
          <p className="text-lg text-gray-700 mb-8">Schedule a baseline fertility assessment today and get clarity on your path to parenthood.</p>
          <Link href="/book-appointment" className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl group">
            Book Your Assessment
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </main>
  );
}

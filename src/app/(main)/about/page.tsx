import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Heart, ShieldCheck, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | VB Fertility Clinic",
  description: "Learn about the history, mission, and world-class reproductive care standards behind VB Fertility Center in Lagos.",
};

const coreValues = [
  {
    icon: <Heart className="w-6 h-6 text-green-600" />,
    title: "Compassionate Care",
    description: "Every fertility journey is personal. We treat every patient like family, offering unwavering emotional and psychological support."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-green-600" />,
    title: "Uncompromising Quality",
    description: "Equipped with state-of-the-art IVF labs, we adhere strictly to international protocols to maintain peak success rates."
  },
  {
    icon: <Users className="w-6 h-6 text-green-600" />,
    title: "Integrity & Transparency",
    description: "No hidden fees or false promises. We provide clear, honest medical assessments and upfront financial structures."
  },
  {
    icon: <Award className="w-6 h-6 text-green-600" />,
    title: "Continuous Innovation",
    description: "Reproductive science evolves rapidly. Our team consistently trains across the globe to bring the latest technological breakthroughs to our clinic."
  }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-20">
      
      {/* Hero Section */}
      <section className="relative bg-blue-900 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image 
            src="https://images.unsplash.com/photo-1584043720379-b13c1cbfaf08?q=80&w=2000&auto=format&fit=crop"
            alt="Clinic Interior"
            fill
            className="object-cover"
          />
        </div>
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">Our Story</span>
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Pioneering Fertility Care in West Africa</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            For over a decade, VB Fertility Center has been a leading beacon of hope, turning the complex dream of parenthood into a beautiful reality.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-24 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1544126592-807ade215a0b?q=80&w=1000&auto=format&fit=crop"
                alt="Doctor talking to patients"
                fill
                className="object-cover"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading text-blue-900 mb-4 leading-tight">Our Mission Is Simple: Help You Build Your Family</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Founded with the vision to provide easily accessible, world-class fertility care locally, Vine Branch Fertility Center has grown into an international destination for reproductive endocrinology. 
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We understand that dealing with infertility can be one of the most challenging experiences a couple can face. That is why our facility was designed not just as a medical clinic, but as a sanctuary. From our luxurious, stress-free waiting lounges to our cutting-edge embryology laboratories, every detail was carefully chosen to optimize your outcome and comfort.
              </p>
              
              <div className="pt-6 border-t border-gray-100 mt-8">
                <Link href="/book-appointment" className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center">
                  Schedule a tour of our facility
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 px-4 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading text-blue-900 mb-6">Built on Trust and Excellence</h2>
            <p className="text-lg text-gray-600">
              Our impressive success rates are driven by a strict adherence to our core clinic philosophies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-100 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-blue-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </main>
  );
}

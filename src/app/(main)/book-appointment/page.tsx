import { Metadata } from "next";
import BookingForm from "@/components/ui/BookingForm";
import TrustBadges from "@/components/ui/TrustBadges";

export const metadata: Metadata = {
  title: "Book an Appointment | VB Fertility Clinic",
  description: "Schedule your initial consultation with our fertility specialists at VB Fertility Clinic in Lagos.",
};

export default function BookAppointmentPage() {
  return (
    <main className="min-h-screen py-24 bg-blue-50/30">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
          
          <div className="lg:col-span-4 space-y-8 mt-4 lg:mt-12">
            <div>
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-3 block">First Step</span>
              <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6 leading-tight">Start Your Journey</h1>
              <p className="text-lg text-gray-700">
                A consultation is the best way to explore your options. Our specialists are ready to listen, evaluate, and guide you towards the most effective path.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h4 className="font-heading font-semibold text-blue-900 mb-2">What to Expect</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Comprehensive medical history review</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Baseline ultrasound (if applicable)</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Customized initial treatment plan outline</li>
                <li className="flex items-start"><span className="text-green-500 mr-2">✓</span> Transparent financial counseling session</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BookingForm />
          </div>

        </div>

      </div>
      
      <div className="mt-24">
        <TrustBadges />
      </div>

    </main>
  );
}

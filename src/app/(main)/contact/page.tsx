import { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | VB Fertility Clinic",
  description: "Get in touch with VB Fertility Clinic in Lagos. Reach our support desk or get directions to our world-class medical facility.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen py-24 bg-gray-50/50">
      
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Get in Touch</span>
          <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6 leading-tight">We're Here to Help</h1>
          <p className="text-lg text-gray-700">
            Have a question about our treatments, need to track a test result, or want to schedule an initial consultation? Our patient care team is readily available.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Information Cards */}
          <div className="space-y-6">
            
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 mr-6">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-blue-900 mb-2">Visit Our Clinic</h3>
                <p className="text-gray-600 leading-relaxed">
                  VineBranch Fertility Center,<br/>
                  Ibadan, Oyo State,<br/>
                  Nigeria
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 mr-6">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-blue-900 mb-2">Call Us Directly</h3>
                <p className="text-gray-600 leading-relaxed mb-1">
                  Support Desk: <a href="tel:+2348064819901" className="text-blue-600 hover:underline">+234 806 481 9901</a>
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Consultation: <a href="tel:+2348064819901" className="text-blue-600 hover:underline">+234 806 481 9901</a>
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 mr-6">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-blue-900 mb-2">Email Inquiries</h3>
                <p className="text-gray-600 leading-relaxed mb-1">
                  General: <a href="mailto:hello@vbfertility.com" className="text-blue-600 hover:underline">hello@vbfertility.com</a>
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Medical Records: <a href="mailto:records@vbfertility.com" className="text-blue-600 hover:underline">records@vbfertility.com</a>
                </p>
              </div>
            </div>
            
            <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-lg border border-blue-800 flex items-start">
              <div className="w-14 h-14 bg-blue-800 rounded-2xl flex items-center justify-center flex-shrink-0 mr-6">
                <Clock className="w-6 h-6 text-blue-200" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold mb-2">Operating Hours</h3>
                <p className="text-blue-200 leading-relaxed mb-1">Mondays to Fridays: 8:00 am - 4:00 pm</p>
                <p className="text-blue-200 leading-relaxed">Saturdays: 9:00 am - 12:00 pm</p>
              </div>
            </div>

          </div>

          {/* Quick Support Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100">
            <h3 className="text-2xl font-heading font-semibold text-blue-900 mb-6">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-gray-50/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-gray-50/50" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-gray-50/50" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">How can we help you?</label>
                <textarea rows={5} className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 bg-gray-50/50"></textarea>
              </div>

              <button type="button" className="w-full py-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-lg flex justify-center items-center">
                Send Secure Message
              </button>
            </form>
          </div>

        </div>

      </div>
      
    </main>
  );
}

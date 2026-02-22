"use client";

import { MessageCircle, Phone, Calendar } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show sticky buttons after scrolling down a bit
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`fixed z-50 transition-all duration-500 ease-in-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
      
      {/* Desktop Sticky Booking - Only shows on larger screens */}
      <div className="hidden lg:flex fixed bottom-8 right-8 flex-col space-y-4 items-end">
        <a 
          href="https://wa.me/2348000000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-xl hover:scale-110 hover:bg-green-600 transition-all cursor-pointer relative"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat with us
          </span>
        </a>

        <Link 
          href="/book-appointment"
          className="bg-blue-600 text-white py-3 px-6 rounded-full shadow-2xl hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center space-x-2 font-medium border border-blue-400/30"
        >
          <Calendar className="w-5 h-5" />
          <span>Book Consultation</span>
        </Link>
      </div>

      {/* Mobile Bottom Bar - Sticky Quick Actions for Small Screens */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] p-3 flex justify-around items-center z-50 pb-safe">
        <a 
          href="tel:+2348000000000" 
          className="flex flex-col items-center justify-center text-gray-500 hover:text-blue-600 p-2"
        >
          <Phone className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">Call</span>
        </a>
        
        <a 
          href="https://wa.me/2348000000000" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-green-500 hover:text-green-600 p-2"
        >
          <MessageCircle className="w-6 h-6 mb-1" />
          <span className="text-xs font-medium">WhatsApp</span>
        </a>

        <Link 
          href="/book-appointment"
          className="bg-blue-600 text-white flex-1 ml-4 py-3 rounded-xl flex justify-center items-center shadow-md active:scale-95 transition-transform"
        >
          <Calendar className="w-4 h-4 mr-2" />
          <span className="font-semibold text-sm">Book Free Consult</span>
        </Link>
      </div>

    </div>
  );
}

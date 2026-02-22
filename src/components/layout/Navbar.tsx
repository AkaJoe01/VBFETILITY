"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, Calendar } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Image 
                src="/images/vb-logo.png" 
                alt="VB Fertility Logo" 
                width={160} 
                height={48} 
                className="h-10 w-auto md:h-12 object-contain"
                priority
              />
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">About</Link>
            <Link href="/specialists" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Specialists</Link>
            <Link href="/treatments/ivf" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Treatments</Link>
            <Link href="/faq" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">FAQ</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:+1234567890" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
              <Phone className="w-4 h-4 mr-2" />
              <span className="font-medium text-sm">Call Us</span>
            </a>
            <Link href="/book-appointment" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-colors shadow-sm shadow-blue-200 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              Book Free Consult
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/about" className="block px-3 py-2 text-gray-600 hover:text-blue-600 font-medium">About</Link>
            <Link href="/specialists" className="block px-3 py-2 text-gray-600 hover:text-blue-600 font-medium">Specialists</Link>
            <Link href="/treatments/ivf" className="block px-3 py-2 text-gray-600 hover:text-blue-600 font-medium">Treatments</Link>
            <Link href="/faq" className="block px-3 py-2 text-gray-600 hover:text-blue-600 font-medium">FAQ</Link>
            <Link href="/book-appointment" className="block px-3 py-2 text-blue-600 font-bold">Book Appointment</Link>
          </div>
        </div>
      )}
    </header>
  );
}

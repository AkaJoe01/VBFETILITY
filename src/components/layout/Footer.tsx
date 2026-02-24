import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-blue-900 setext-white pt-16 pb-8 text-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <Link href="/" className="mb-6 block">
              <Image 
                src="/images/vb-logo.png" 
                alt="VB Fertility Logo" 
                width={180} 
                height={54} 
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-blue-200 mb-6 leading-relaxed">
              World-class fertility treatments with compassionate care. Your journey to parenthood begins here.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/specialists" className="hover:text-white transition-colors">Our Specialists</Link></li>
              <li><Link href="/success-stories" className="hover:text-white transition-colors">Success Stories</Link></li>
              <li><Link href="/insurance-pricing" className="hover:text-white transition-colors">Insurance & Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog & News</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">Treatments</h3>
            <ul className="space-y-3">
              <li><Link href="/treatments/ivf" className="hover:text-white transition-colors">In Vitro Fertilization (IVF)</Link></li>
              <li><Link href="/treatments/iui" className="hover:text-white transition-colors">Intrauterine Insemination (IUI)</Link></li>
              <li><Link href="/treatments/egg-freezing" className="hover:text-white transition-colors">Egg Freezing</Link></li>
              <li><Link href="/treatments/fertility-testing" className="hover:text-white transition-colors">Sperm washing</Link></li>
              <li><Link href="/treatments/fertility-testing" className="hover:text-white transition-colors">Frozen embryo transfer (FET)</Link></li>
              <li><Link href="/treatments/genetic-screening" className="hover:text-white transition-colors">Genetic Screening</Link></li>
              <li><Link href="/treatments/fertility-testing" className="hover:text-white transition-colors">TANDEM</Link></li>
              <li><Link href="/treatments/fertility-testing" className="hover:text-white transition-colors">Fertility Testing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-lg text-white mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-blue-400 shrink-0 mt-0.5" />
                <span>123 Fertility Way,<br />Victoria Island, Lagos</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-400 shrink-0" />
                <a href="tel:+2348000000000" className="hover:text-white transition-colors">+234 800 000 0000</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-400 shrink-0" />
                <a href="mailto:hello@vbfertility.com" className="hover:text-white transition-colors">hello@vbfertility.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-blue-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-300">
          <p>&copy; {new Date().getFullYear()} VB Fertility Clinic. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

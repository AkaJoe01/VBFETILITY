import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/ui/FloatingActions';
import LeadCaptureModal from '@/components/ui/LeadCaptureModal';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'VB Fertility Center | Premium Fertility Care in Ibadan',
  description: 'World-class fertility treatments including IVF, IUI, TANDEM, and Egg Freezing. Start your journey to parenthood with our expert specialists today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased text-foreground bg-background`}>
        <Navbar />
        {/* Add padding top to account for fixed navbar height (h-20 = 80px), pb-24 for mobile tab bar */}
        <div className="pt-20 pb-20 lg:pb-0 min-h-screen">
          {children}
        </div>
        <FloatingActions />
        <LeadCaptureModal />
        <Footer />
      </body>
    </html>
  );
}

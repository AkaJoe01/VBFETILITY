"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function LeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Show modal after 15 seconds if it hasn't been shown before
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    }, 15000);

    return () => clearTimeout(timer);
  }, [hasShown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md relative overflow-hidden animate-in zoom-in-95 duration-300">
        
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-1 bg-white rounded-full bg-opacity-50"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="bg-blue-600 p-8 text-white text-center">
          <h2 className="text-2xl font-heading font-bold mb-2">Free Fertility Guide</h2>
          <p className="opacity-90">Discover everything you need to know about starting your IVF journey in 2024.</p>
        </div>

        <div className="p-8">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              setIsOpen(false);
              // Handle submission
            }}
            className="space-y-4"
          >
            <div>
              <input 
                type="text" 
                placeholder="First Name" 
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all bg-gray-50"
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Email Address" 
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 transition-all bg-gray-50"
              />
            </div>
            <button 
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-colors"
            >
              Download PDF Now
            </button>
            <p className="text-xs text-center text-gray-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

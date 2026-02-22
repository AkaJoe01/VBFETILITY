import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insurance & Pricing Options | VB Fertility Clinic",
  description: "Transparent pricing and insurance information for IVF, IUI, and other fertility treatments at VB Fertility Clinic.",
};

export default function InsurancePricingPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Insurance & Pricing</h1>
        <p className="text-lg text-gray-700">
          We believe in transparent, navigable financial planning for your fertility journey.
        </p>
      </div>
    </main>
  );
}

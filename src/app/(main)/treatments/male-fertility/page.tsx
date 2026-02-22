import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Male Fertility Treatments | VB Fertility Clinic",
  description: "Comprehensive diagnostics and advanced treatments for male infertility factors at VB Fertility Clinic.",
};

export default function MaleFertilityPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Male Fertility</h1>
        <p className="text-lg text-gray-700">
          Advanced semen analysis, ICSI, and fertility solutions for male patients.
        </p>
      </div>
    </main>
  );
}

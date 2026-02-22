import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fertility Testing & Diagnostics | VB Fertility Clinic",
  description: "Start with answers. Comprehensive male and female reproductive health testing at VB Fertility Clinic.",
};

export default function TestingPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Fertility Testing</h1>
        <p className="text-lg text-gray-700">
          Understand your baseline reproductive health with clear, compassionate fertility assessments.
        </p>
      </div>
    </main>
  );
}

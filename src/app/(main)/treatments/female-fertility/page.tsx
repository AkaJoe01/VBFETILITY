import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Female Fertility Treatments | VB Fertility Clinic",
  description: "Specialized diagnostics and focused care plans for female infertility challenges at VB Fertility Clinic.",
};

export default function FemaleFertilityPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Female Fertility</h1>
        <p className="text-lg text-gray-700">
          Diagnosing conditions like PCOS and endometriosis, providing tailored treatment interventions.
        </p>
      </div>
    </main>
  );
}

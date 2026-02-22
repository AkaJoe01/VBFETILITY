import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Genetic Screening (PGT-A) | VB Fertility Clinic",
  description: "Preimplantation genetic testing services to ensure embryo health and improve pregnancy success rates.",
};

export default function GeneticScreeningPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Genetic Screening</h1>
        <p className="text-lg text-gray-700">
          Advanced embryo screening (PGT-A/PGT-M) improving outcomes and reducing miscarriage risks.
        </p>
      </div>
    </main>
  );
}

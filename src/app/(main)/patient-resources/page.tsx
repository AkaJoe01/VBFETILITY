import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Resources & Guides | VB Fertility Clinic",
  description: "Downloadable guides, preparation checklists, and support resources for patients at VB Fertility Clinic.",
};

export default function PatientResourcesPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Patient Resources</h1>
        <p className="text-lg text-gray-700">
          Access our comprehensive collection of guides, medication protocols, and supportive materials.
        </p>
      </div>
    </main>
  );
}

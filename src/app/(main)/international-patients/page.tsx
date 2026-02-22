import { Metadata } from "next";

export const metadata: Metadata = {
  title: "International Patients | VB Fertility Clinic",
  description: "Comprehensive concierge support and world-class care for patients traveling to VB Fertility Clinic from abroad.",
};

export default function InternationalPatientsPage() {
  return (
    <main className="min-h-screen py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">International Patients</h1>
        <p className="text-lg text-gray-700">
          Providing exceptional care, travel assistance, and coordination for global families.
        </p>
      </div>
    </main>
  );
}

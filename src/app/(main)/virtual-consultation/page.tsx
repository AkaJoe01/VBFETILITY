import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Virtual Consultation | VB Fertility Clinic",
  description: "Convenient telehealth and virtual consultations with top fertility doctors from the comfort of your home.",
};

export default function VirtualConsultationPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Virtual Consultation</h1>
        <p className="text-lg text-gray-700">
          Expert care from anywhere. Schedule an online video consultation today.
        </p>
      </div>
    </main>
  );
}

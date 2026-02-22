import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Success Stories | VB Fertility Clinic",
  description: "Read inspiring stories of families who achieved their dream of parenthood through VB Fertility Clinic.",
};

export default function SuccessStoriesPage() {
  return (
    <main className="min-h-screen py-24 bg-green-50/50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Success Stories</h1>
        <p className="text-lg text-gray-700">
          Heartwarming patient testimonials and video features about bringing new life into the world.
        </p>
      </div>
    </main>
  );
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intrauterine Insemination (IUI) | Treatments | VB Fertility Clinic",
  description: "Discover our IUI treatment options at VB Fertility Clinic, a straightforward and often first-line approach to building your family.",
};

export default function IUIPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Intrauterine Insemination (IUI)</h1>
        <p className="text-lg text-gray-700">
          Information on our IUI procedures, patient criteria, and how we help increase your chances of conception.
        </p>
      </div>
    </main>
  );
}

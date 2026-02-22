import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | VB Fertility Clinic",
  description: "Find answers to the most common questions regarding IVF, IUI, egg freezing, costs, and fertility treatments at VB Fertility Clinic.",
};

export default function FAQPage() {
  return (
    <main className="min-h-screen py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-700">
          Everything you need to know about starting your fertility journey with us.
        </p>
      </div>
    </main>
  );
}

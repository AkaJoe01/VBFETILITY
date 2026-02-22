import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | VB Fertility Clinic",
  description: "Terms and conditions of use for the VB Fertility Clinic website and patient services.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl text-gray-800">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-8">Terms of Service</h1>
        <div className="prose prose-blue max-w-none">
          <p>Last updated: [Date]</p>
          <p>
            Please read these terms and conditions carefully before using Our Service.
            These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Clinic.
          </p>
        </div>
      </div>
    </main>
  );
}

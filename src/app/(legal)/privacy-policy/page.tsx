import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | VB Fertility Clinic",
  description: "Privacy policy and data protection guidelines for VB Fertility Clinic patients and website visitors.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl text-gray-800">
        <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-8">Privacy Policy</h1>
        <div className="prose prose-blue max-w-none">
          <p>Last updated: [Date]</p>
          <p>
            VB Fertility Clinic ("we," "us," or "our") respects your privacy and is committed to protecting your personal data.
            This privacy policy will inform you as to how we look after your personal data when you visit our website...
          </p>
        </div>
      </div>
    </main>
  );
}

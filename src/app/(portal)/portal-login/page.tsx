import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Portal Login | VB Fertility Clinic",
  description: "Securely log in to the VB Fertility Clinic Patient Portal to view test results, manage appointments, and message your care team.",
};

export default function PortalLoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="mt-6 text-center text-3xl font-heading tracking-tight text-blue-900">
            Patient Portal Login
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Access your secure health information
          </p>
        </div>
        {/* Placeholder for actual login form component */}
        <div className="mt-8 space-y-6">
          <div className="text-center text-sm text-gray-500 italic">
            Login form rendering...
          </div>
        </div>
      </div>
    </main>
  );
}

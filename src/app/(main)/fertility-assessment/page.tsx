import { Metadata } from "next";
import InteractiveQuiz from "@/components/ui/InteractiveQuiz";

export const metadata: Metadata = {
  title: "Fertility Assessment Quiz | VB Fertility Clinic",
  description: "Take our interactive fertility assessment quiz to understand your reproductive health and next steps.",
};

export default function FertilityAssessmentPage() {
  return (
    <main className="min-h-screen py-24 bg-blue-50/50">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        
        <div className="mb-12">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-3 block">Self Assessment</span>
          <h1 className="text-4xl md:text-5xl font-heading text-blue-900 mb-6">Fertility Assessment Quiz</h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Answer a few quick questions to receive personalized insights and recommendations for your fertility journey. Your responses are completely private.
          </p>
        </div>

        <InteractiveQuiz />

      </div>
    </main>
  );
}

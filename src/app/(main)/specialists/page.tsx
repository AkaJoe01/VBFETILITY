import { Metadata } from "next";
import DoctorsGrid from "@/components/ui/DoctorsGrid";

export const metadata: Metadata = {
  title: "Our Specialists | VB Fertility Clinic",
  description: "Meet our dedicated team of expert fertility specialists, embryologists, and compassionate care coordinators at VB Fertility Clinic.",
};

export default function SpecialistsPage() {
  return (
    <main className="min-h-screen pt-20">
      <div className="bg-blue-900 text-white py-24 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-4 block">Medical Team</span>
          <h1 className="text-4xl md:text-6xl font-heading mb-6 tracking-tight">Exceptional Minds. Compassionate Hearts.</h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto">
            Our internationally trained board-certified reproductive endocrinologists, andrology experts, and skilled embryologists are deeply committed to your success.
          </p>
        </div>
      </div>
      
      {/* Leveraging the robust DoctorsGrid component built earlier */}
      <DoctorsGrid />
      
    </main>
  );
}

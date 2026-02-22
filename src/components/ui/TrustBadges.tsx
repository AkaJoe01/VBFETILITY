import { CheckCircle, ShieldCheck, Award, Star } from "lucide-react";

const badges = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
    title: "JCI Accredited",
    description: "Gold Standard in Global Healthcare"
  },
  {
    icon: <Award className="w-8 h-8 text-blue-600" />,
    title: "Best IVF Center 2024",
    description: "Healthcare Excellence Awards"
  },
  {
    icon: <Star className="w-8 h-8 text-blue-600" />,
    title: "4.9/5 Google Reviews",
    description: "Based on 350+ Patient Reviews"
  },
  {
    icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
    title: "Board Certified",
    description: "Internationally Trained Specialists"
  }
];

export default function TrustBadges() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-heading text-blue-900 font-semibold mb-3">
            Recognized for Excellence
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We operate under the highest international medical standards, ensuring safety, efficacy, and ethical care at every step.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12">
          {badges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center text-center p-4 group">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
                {badge.icon}
              </div>
              <h3 className="font-heading font-semibold text-gray-900 mb-1">{badge.title}</h3>
              <p className="text-sm text-gray-500">{badge.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intrauterine Insemination (IUI) | Treatments | VB Fertility Clinic",
  description: "Discover our IUI treatment options at VB Fertility Clinic, a straightforward and often first-line approach to building your family.",
};

export default function IUIPage() {
  return (
    <main className="min-h-screen py-24 bg-white">
      <div className="bg-blue-900 text-white py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-heading mb-6 tracking-tight">Intrauterine Insemination (IUI)</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            A simple, less invasive first step in assisted reproductive technology designed to give sperm a head start.
          </p>
        </div>
      </div>

      <section className="py-20 px-4 container mx-auto max-w-4xl">
        <h2 className="text-3xl font-heading text-blue-900 mb-6">What is IUI?</h2>
        <div className="space-y-6">
          <p className="text-lg text-gray-700 leading-relaxed">
            Intrauterine Insemination (IUI) is a fertility treatment that involves placing sperm inside a woman’s uterus to facilitate fertilization. The goal of IUI is to increase the number of sperm that reach the fallopian tubes and subsequently increase the chance of fertilization.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            IUI provides the sperm an advantage by giving it a head start but still requires a sperm to reach and fertilize the egg on its own. It is a less invasive and less expensive option compared to In Vitro Fertilization.
          </p>
        </div>
      </section>
    </main>
  );
}

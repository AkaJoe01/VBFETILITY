import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, User, Share2 } from "lucide-react";
import { notFound } from "next/navigation";

// Mocking a simple database of blog posts tailored to match the parent page's slugs
const articles: Record<string, { title: string, content: string, date: string, author: string, category: string, image: string }> = {
  "endometriosis-fertility": {
    title: "Endometriosis and Fertility: What Every Woman Trying to Conceive Should Know",
    content: "Endometriosis is one of the most common yet misunderstood conditions affecting women of reproductive age. It occurs when tissue similar to the lining of the uterus grows outside of it, causing pain, inflammation, and potential scarring (adhesions). For many women, obtaining a diagnosis takes years. Most importantly, up to 50% of women diagnosed with endometriosis may face difficulties with fertility. Here at VB Fertility Clinic, we approach endometriosis objectively, utilizing ultrasonography and advanced diagnostics followed by individualized treatment plans—ranging from minimally invasive laparoscopy to tailored IVF protocols, designed to calm inflammation and secure successful pregnancies.",
    date: "Feb 10, 2024",
    author: "Dr. Sarah Johnson",
    category: "Reproductive Health",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=2000&auto=format&fit=crop"
  },
  "understanding-fertility": {
    title: "Understanding Fertility: A Journey That Deserves Care, Patience, and Hope",
    content: "Fertility is deeply personal. For many people, it's a journey filled with hope, questions, and sometimes setbacks. It can be physically draining and emotionally taxing. We emphasize that navigating infertility should not be done in isolation. Cultivating patience, leaning into medical expertise, and building a supportive community profoundly impact the experience. Our dedicated staff is devoted not just to clinical outcomes, but to the holistic well-being of the prospective parents we serve.",
    date: "Jan 28, 2024",
    author: "VB Fertility Team",
    category: "Patient Support",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2000&auto=format&fit=crop"
  },
  "male-factors-infertility": {
    title: "Male Factors Contributing to Infertility",
    content: "Infertility is often thought of as a women-centered issue, but male factors contribute to about 50% of all cases. Issues ranging from low sperm shape (morphology), poor movement (motility), or low count (oligospermia) can drastically hinder natural conception. Advancements like ICSI (Intracytoplasmic Sperm Injection) have revolutionized our ability to help men facing severe infertility become biological fathers. Early testing with a comprehensive semen analysis is vital to establishing a successful course of treatment.",
    date: "Jan 15, 2024",
    author: "Dr. James Wilson",
    category: "Male Fertility",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=2000&auto=format&fit=crop"
  },
  "sperm-quality-myth": {
    title: "Don't Fall for the 'Sperm Sinks' Myth: What Really Determines Sperm Quality",
    content: "Have you ever heard the old tale that you can tell a man's fertility by his appearance? This 'sperm sinks' myth is utterly debunked by modern andrology. Male fertility is an invisible factor driven by complex hormone cascades, genetics, and microscopic cell abnormalities. Only a scientifically conducted semen analysis can gauge true reproductive health. We break down the real science of what impacts sperm quality, including dietary influence, heat exposure, and environmental toxins.",
    date: "Dec 05, 2023",
    author: "Dr. Michael Chen",
    category: "Myths & Facts",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=2000&auto=format&fit=crop"
  },
  "decade-of-dreams-at-10": {
    title: "A Decade of Fulfilled Dreams: Celebrating Vine Branch Fertility Centre at 10",
    content: "Ten years. A decade. In the world of dreams, hope, and new beginnings, this milestone represents thousands of healthy babies delivered and families made whole. Looking back on ten years of groundbreaking IVF success in Lagos, we celebrate the tireless dedication of our medical teams and the incredible resilience of our patients. The future holds even more promise as we introduce the latest in NGS and predictive AI into our embryology labs.",
    date: "Nov 20, 2023",
    author: "VB Fertility Team",
    category: "Clinic News",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
  },
};

type Props = {
  params: Promise<{ slug: string }> | { slug: string };
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await Promise.resolve(props.params);
  const article = articles[params.slug];
  
  if (!article) return { title: "Article Not Found | VB Fertility Clinic" };
  
  return {
    title: `${article.title} | VB Fertility Blog`,
    description: article.content.substring(0, 150) + "...",
  };
}

export default async function BlogPostPage(props: Props) {
  const params = await Promise.resolve(props.params);
  const article = articles[params.slug];
  
  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen pt-24 pb-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/blog" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors font-medium">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to All Articles
          </Link>
        </div>
        
        {/* Article Header */}
        <header className="mb-10 text-center">
          <div className="inline-block bg-blue-50 text-blue-800 font-semibold tracking-wider uppercase text-xs px-3 py-1 rounded-full mb-6 relative">
            {article.category}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading text-blue-900 leading-tight mb-8">
            {article.title}
          </h1>
          <div className="flex items-center justify-center text-gray-500 space-x-6 text-sm divide-x divide-gray-200">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {article.date}
            </div>
            <div className="flex items-center pl-6">
              <User className="w-4 h-4 mr-2" />
              {article.author}
            </div>
          </div>
        </header>

      </div>

      {/* Featured Image */}
      <div className="w-full max-w-6xl mx-auto px-4 mb-16">
        <div className="relative h-[400px] md:h-[600px] w-full rounded-[40px] overflow-hidden shadow-xl">
          <Image 
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="container mx-auto px-4 max-w-3xl">
        <article className="prose prose-lg prose-blue max-w-none prose-headings:font-heading prose-headings:text-blue-900 prose-p:text-gray-700 prose-p:leading-relaxed">
          <p className="text-xl font-medium text-gray-800 leading-relaxed mb-8">
            {article.content.substring(0, article.content.indexOf('.') + 1)}
          </p>
          <p>
            {article.content.substring(article.content.indexOf('.') + 1).trim()}
          </p>
          
          <div className="mt-12 bg-green-50/50 rounded-2xl p-8 border border-green-100 flex items-start">
            <div className="bg-white p-3 rounded-full shadow-sm mr-6 shrink-0">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
              <h4 className="text-xl font-heading text-blue-900 mb-2">Discuss your options today</h4>
              <p className="text-gray-600 mb-4 text-sm">Every fertility journey is strictly personal. Consult with our expert medical team.</p>
              <Link href="/book-appointment" className="text-blue-600 font-bold hover:text-blue-800 flex items-center">
                Book a Consultation
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

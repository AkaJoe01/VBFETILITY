import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Fertility Blog & Resources | VB Fertility Clinic",
  description: "Read the latest news, updates, and expert articles on fertility treatments, IVF success, and reproductive health.",
};

const blogPosts = [
  {
    id: 1,
    title: "Endometriosis and Fertility: What Every Woman Trying to Conceive Should Know",
    excerpt: "Endometriosis is one of the most common yet misunderstood conditions affecting women of reproductive age. Explore its impact on fertility and the available treatments.",
    date: "Feb 10, 2024",
    author: "Dr. Sarah Johnson",
    category: "Reproductive Health",
    image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/endometriosis-fertility"
  },
  {
    id: 2,
    title: "Understanding Fertility: A Journey That Deserves Care, Patience, and Hope",
    excerpt: "Fertility is deeply personal. For many people, it's a journey filled with hope, questions, and sometimes setbacks. Learn how to navigate the emotional landscape.",
    date: "Jan 28, 2024",
    author: "VB Fertility Team",
    category: "Patient Support",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/understanding-fertility"
  },
  {
    id: 3,
    title: "Male Factors Contributing to Infertility",
    excerpt: "Infertility is often thought of as a women-centered issue, but male factors contribute to about 50% of all cases. Discover exactly what affects male fertility and how we test for it.",
    date: "Jan 15, 2024",
    author: "Dr. James Wilson",
    category: "Male Fertility",
    image: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/male-factors-infertility"
  },
  {
    id: 4,
    title: "Don't Fall for the 'Sperm Sinks' Myth: What Really Determines Sperm Quality",
    excerpt: "Have you ever heard the old tale that you can tell a man's fertility by his appearance? We debunk common fertility myths with actual reproductive science.",
    date: "Dec 05, 2023",
    author: "Dr. Michael Chen",
    category: "Myths & Facts",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/sperm-quality-myth"
  },
  {
    id: 5,
    title: "A Decade of Fulfilled Dreams: Celebrating Vine Branch Fertility Centre at 10",
    excerpt: "Ten years. A decade. In the world of dreams, hope, and new beginnings, this milestone represents thousands of healthy babies delivered and families made whole.",
    date: "Nov 20, 2023",
    author: "VB Fertility Team",
    category: "Clinic News",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/decade-of-dreams-at-10"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen py-24 bg-gray-50/50">
      
      {/* Header */}
      <div className="bg-blue-900 text-white py-20 px-4 mb-16">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="text-green-400 font-semibold tracking-wider uppercase text-sm mb-3 block">Expert Insights</span>
          <h1 className="text-4xl md:text-5xl font-heading mb-6">Fertility Blog & News</h1>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Stay informed with the latest research, treatment guides, and success stories from our world-class team of reproductive endocrinologists.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group flex flex-col">
              <div className="relative h-60 w-full overflow-hidden">
                <Image 
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-900">
                  {post.category}
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <div className="flex items-center text-sm text-gray-500 mb-3 space-x-4">
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-1"/> {post.date}</span>
                  <span className="flex items-center"><User className="w-4 h-4 mr-1"/> {post.author}</span>
                </div>
                <h2 className="text-xl font-heading font-semibold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  <Link href={post.slug}>{post.title}</Link>
                </h2>
                <p className="text-gray-600 mb-6 line-clamp-3 flex-1">{post.excerpt}</p>
                
                <Link href={post.slug} className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors group/link mt-auto">
                  Read Article
                  <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        
        {/* Pagination placeholder */}
        <div className="mt-16 flex justify-center space-x-2">
          <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">1</button>
          <button className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center font-medium transition-colors">2</button>
          <button className="px-4 h-10 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center font-medium transition-colors">Next</button>
        </div>
      </div>
      
    </main>
  );
}

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  content: string;
}

export function PolicyLayout({ title, lastUpdated, content }: PolicyLayoutProps) {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-brand transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-2">{title}</h1>
        <p className="text-sm text-gray-400 mb-12">Last updated: {lastUpdated}</p>
        <div
          className="prose prose-invert prose-headings:font-heading prose-headings:font-bold prose-headings:text-white prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-4 prose-ul:text-gray-300 prose-ul:leading-relaxed prose-li:mb-2 prose-strong:text-white max-w-none"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </div>
  );
}

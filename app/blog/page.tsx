import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles, guides, and tips for MBA aspirants.',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen py-32">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
        <SectionTitle as="h1">Blog</SectionTitle>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Coming soon. We&apos;re working on articles, guides, and tips to help you on your MBA
          journey. Check back soon!
        </p>
        <Button href="/" variant="secondary">
          Back to Home
        </Button>
      </div>
    </div>
  );
}

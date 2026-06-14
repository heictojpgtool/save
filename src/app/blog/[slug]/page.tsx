import type { Metadata } from 'next';
import { BlogPost } from '@/pages/BlogPost';

export const metadata: Metadata = {
  title: 'How to Download TikTok Videos Without Watermark in 2026',
  description: 'A comprehensive guide on saving your favorite TikTok videos directly to your device without any annoying watermarks.',
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogPost slug={slug} />;
}

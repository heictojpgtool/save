import type { Metadata } from 'next';
import { Blog } from '@/pages/Blog';

export const metadata: Metadata = {
  title: 'TikSaver Blog',
  description: 'Latest news, guides, and tips for downloading TikTok videos.',
};

export default function Page() {
  return <Blog />;
}

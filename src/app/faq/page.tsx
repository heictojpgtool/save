import type { Metadata } from 'next';
import { FaqPage } from '@/pages/FaqPage';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about TikSaver TikTok Video Downloader.',
};

export default function Page() {
  return <FaqPage />;
}

import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/pages/PrivacyPolicy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for TikSaver TikTok Downloader',
};

export default function Page() {
  return <PrivacyPolicy />;
}

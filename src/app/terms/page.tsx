import type { Metadata } from 'next';
import { Terms } from '@/pages/Terms';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for TikSaver',
};

export default function Page() {
  return <Terms />;
}

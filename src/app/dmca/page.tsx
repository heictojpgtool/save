import type { Metadata } from 'next';
import { DMCA } from '@/pages/LegalPages';

export const metadata: Metadata = {
  title: 'DMCA Policy',
  description: 'DMCA Policy for TikSaver',
};

export default function Page() {
  return <DMCA />;
}

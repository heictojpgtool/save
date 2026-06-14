import type { Metadata } from 'next';
import { Disclaimer } from '@/pages/LegalPages';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Disclaimer for TikSaver',
};

export default function Page() {
  return <Disclaimer />;
}

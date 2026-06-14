import type { Metadata } from 'next';
import { Contact } from '@/pages/LegalPages';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the TikSaver team',
};

export default function Page() {
  return <Contact />;
}

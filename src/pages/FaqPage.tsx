import { PageLayout } from '../components/PageLayout';
import { Faq } from '../components/Faq';

export function FaqPage() {
  return (
    <PageLayout 
      title="Frequently Asked Questions" 
      description="Find answers to common questions about TikSaver TikTok Video Downloader."
    >
      <p className="lead text-xl text-gray-600 dark:text-gray-400 mb-8">
        If you have any questions about downloading TikTok videos, extracting MP3 audio, or our service in general, you'll likely find the answer here.
      </p>
      
      <div className="not-prose">
        <Faq />
      </div>
      
      <div className="mt-12 text-center p-8 bg-pink-50 dark:bg-pink-950/20 rounded-2xl border border-pink-100 dark:border-pink-900/30">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Still have questions?</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
        <a href="/contact" className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-medium px-6 py-3 rounded-xl transition-colors">
          Contact Us
        </a>
      </div>
    </PageLayout>
  );
}

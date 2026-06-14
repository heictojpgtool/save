import { DownloaderInput } from '../components/DownloaderInput';
import { HowItWorks } from '../components/HowItWorks';
import { Features } from '../components/Features';
import { Faq } from '../components/Faq';

export function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "TikSaver",
    "url": "https://tiktokdownloader.com",
    "description": "Download TikTok videos without watermark in HD quality for free.",
    "applicationCategory": "MultimediaApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-[100px] rounded-full pointer-events-none -z-10 dark:from-pink-500/10 dark:via-purple-500/10 dark:to-blue-500/10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
              TikTok Video Downloader <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
                Without Watermark
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              The fastest way to save TikTok videos in HD quality and extract MP3 audio. 100% Free, no installation required.
            </p>
          </div>
          
          <div id="downloader">
            <DownloaderInput />
          </div>
        </div>
      </section>

      <HowItWorks />
      <Features />
      <Faq />
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-pink-500 to-purple-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to download your favorite videos?</h2>
          <p className="text-lg text-pink-100 mb-8 max-w-2xl mx-auto">
            Join millions of users who trust TikSaver for downloading their favorite TikTok content without watermarks.
          </p>
          <a
            href="#downloader"
            className="bg-white text-pink-600 hover:bg-gray-50 px-8 py-4 rounded-xl font-bold text-lg transition-colors shadow-lg"
          >
            Start Downloading Now
          </a>
        </div>
      </section>
    </>
  );
}

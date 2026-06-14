import { Link as LinkIcon, Download, CheckCircle } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      icon: <LinkIcon size={32} className="text-pink-500" />,
      title: "1. Copy URL",
      description: "Open TikTok app or website, find the video you want to download, and copy its link."
    },
    {
      icon: <Download size={32} className="text-blue-500" />,
      title: "2. Paste Link",
      description: "Paste the copied TikTok video link into our downloader input box above."
    },
    {
      icon: <CheckCircle size={32} className="text-green-500" />,
      title: "3. Download",
      description: "Click the download button and choose your preferred format (MP4 or MP3)."
    }
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">How to Download TikTok Videos</h2>
          <p className="text-gray-600 dark:text-gray-400">Downloading TikTok videos without watermark is incredibly easy. Just follow these three simple steps.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow">
              <div className="bg-white dark:bg-gray-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{step.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

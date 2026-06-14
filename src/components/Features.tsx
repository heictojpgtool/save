import { Zap, Shield, Smartphone, Video, Music, Globe } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: <Video size={28} className="text-pink-500" />,
      title: "No Watermark",
      description: "Download TikTok videos without the annoying watermark logo for a clean viewing experience."
    },
    {
      icon: <Music size={28} className="text-purple-500" />,
      title: "MP3 Audio Support",
      description: "Extract and save high-quality MP3 audio from any TikTok video instantly."
    },
    {
      icon: <Zap size={28} className="text-yellow-500" />,
      title: "Lightning Fast",
      description: "Our advanced servers process and deliver your downloads in milliseconds."
    },
    {
      icon: <Smartphone size={28} className="text-blue-500" />,
      title: "All Devices Supported",
      description: "Works perfectly on PC, Mac, iPhone, iPad, and Android devices without any app installation."
    },
    {
      icon: <Shield size={28} className="text-green-500" />,
      title: "100% Secure",
      description: "We don't store your downloaded files or track your download history. Total privacy."
    },
    {
      icon: <Globe size={28} className="text-indigo-500" />,
      title: "Free Forever",
      description: "Enjoy unlimited downloads completely free. No registration or login required."
    }
  ];

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why Choose TikSaver?</h2>
          <p className="text-gray-600 dark:text-gray-400">The most powerful and feature-rich TikTok video downloader available.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center shadow-sm border border-gray-100 dark:border-gray-700">
                  {feature.icon}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

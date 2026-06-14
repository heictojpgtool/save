import Link from 'next/link';
import { Download } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact Us', path: '/contact' },
      { name: 'Blog', path: '/blog' },
    ],
    Legal: [
      { name: 'Privacy Policy', path: '/privacy-policy' },
      { name: 'Terms & Conditions', path: '/terms' },
      { name: 'DMCA', path: '/dmca' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ],
    Tools: [
      { name: 'TikTok Video Downloader', path: '/' },
      { name: 'TikTok MP3 Downloader', path: '/' },
      { name: 'TikTok Without Watermark', path: '/' },
    ],
  };

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="bg-pink-500 text-white p-1.5 rounded-lg">
                <Download size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight">Tik<span className="text-pink-500">Saver</span></span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
              The fastest and most reliable TikTok video downloader. Download TikTok videos without watermark in HD quality and save TikTok MP3 audio for free.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.Company.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-sm text-gray-600 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.Legal.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-sm text-gray-600 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Tools</h3>
            <ul className="space-y-3">
              {footerLinks.Tools.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-sm text-gray-600 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {currentYear} TikSaver. All rights reserved. Not affiliated with TikTok.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import { PageLayout } from '../components/PageLayout';

const blogPosts = [
  {
    id: 'how-to-download-tiktok-videos',
    title: 'How to Download TikTok Videos Without Watermark in 2026',
    excerpt: 'A comprehensive guide on saving your favorite TikTok videos directly to your device without any annoying watermarks.',
    date: 'October 10, 2026',
    author: 'Alex Carter',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 'tiktok-mp3-download-guide',
    title: 'How to Extract and Download MP3 from TikTok Videos',
    excerpt: 'Found a trending sound on TikTok? Learn how to easily extract and save the audio as an MP3 file to your phone.',
    date: 'October 5, 2026',
    author: 'Sarah Jenkins',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&auto=format&fit=crop&q=60',
  },
  {
    id: 'why-tiktok-downloader-safe',
    title: 'Is it Safe to Use Online TikTok Downloaders?',
    excerpt: 'We explore the security aspects of online video downloaders and how TikSaver protects your privacy.',
    date: 'September 28, 2026',
    author: 'Michael Chen',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff0f?w=800&auto=format&fit=crop&q=60',
  },
];

export function Blog() {
  return (
    <PageLayout
      title="TikSaver Blog"
      description="Latest news, guides, and tips for downloading TikTok videos."
    >
      <div className="not-prose grid gap-8 mt-8">
        {blogPosts.map((post) => (
          <article key={post.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row">
            <div className="w-full md:w-1/3 aspect-video md:aspect-auto h-48 md:h-full overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 md:p-8 w-full md:w-2/3 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <time>{post.date}</time>
                <span>&bull;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 hover:text-pink-500 transition-colors">
                <Link href={`/blog/${post.id}`}>{post.title}</Link>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm font-medium text-gray-900 dark:text-gray-300">By {post.author}</span>
                <Link
                  href={`/blog/${post.id}`}
                  className="text-pink-500 font-semibold hover:text-pink-600 transition-colors"
                >
                  Read More &rarr;
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}

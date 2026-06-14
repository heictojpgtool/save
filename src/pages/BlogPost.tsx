import Link from 'next/link';
import { PageLayout } from '../components/PageLayout';
import { ArrowLeft } from 'lucide-react';

export function BlogPost({ slug }: { slug: string }) {
  // In a real app, fetch post data based on slug.
  // Mock data for demonstration:
  const post = {
    title: 'How to Download TikTok Videos Without Watermark in 2026',
    description: 'A comprehensive guide on saving your favorite TikTok videos directly to your device without any annoying watermarks.',
    date: 'October 10, 2026',
    author: 'Alex Carter',
    content: `
      <p>TikTok has become the ultimate platform for short-form video content, hosting everything from viral dances to educational tutorials and comedy sketches. But what happens when you want to save a video to watch offline, share with friends outside the app, or use for your own creative projects?</p>
      
      <p>By default, when you download a video directly from the TikTok app, it includes a bouncing watermark showing the TikTok logo and the creator's username. While this is great for attribution, it can be distracting and unprofessional if you're compiling videos or want a clean viewing experience.</p>
      
      <h2>Why Use a TikTok Downloader?</h2>
      
      <p>A dedicated TikTok downloader like TikSaver solves several problems:</p>
      <ul>
        <li><strong>No Watermark:</strong> Enjoy clean, unbranded videos.</li>
        <li><strong>High Quality:</strong> Download in HD (High Definition) for crisp playback.</li>
        <li><strong>MP3 Extraction:</strong> Save just the audio if you want a trending sound or song.</li>
        <li><strong>Platform Independent:</strong> Works on iOS, Android, Windows, and Mac without needing to install any software.</li>
      </ul>
      
      <h2>Step-by-Step Guide to Downloading</h2>
      
      <ol>
        <li><strong>Find the Video:</strong> Open the TikTok app or website and navigate to the video you want to save.</li>
        <li><strong>Copy the Link:</strong> Tap the "Share" button (the arrow icon) on the right side of the screen. In the menu that pops up, tap "Copy Link".</li>
        <li><strong>Visit TikSaver:</strong> Open your web browser and go to TikSaver's homepage.</li>
        <li><strong>Paste the Link:</strong> Tap or click on the input box and paste the link you copied.</li>
        <li><strong>Download:</strong> Click the "Download" button. Our system will process the video instantly.</li>
        <li><strong>Choose Format:</strong> Select whether you want the video without a watermark, in HD, or just the MP3 audio.</li>
      </ol>
      
      <h2>Is it Legal?</h2>
      <p>Downloading videos for personal, offline viewing is generally acceptable. However, you must respect copyright laws. Do not re-upload someone else's content as your own or use it for commercial purposes without explicit permission from the original creator.</p>
      
      <h2>Conclusion</h2>
      <p>With tools like TikSaver, keeping your favorite TikTok content is easier than ever. Try it out today and build your ultimate offline video collection!</p>
    `
  };

  if (slug !== 'how-to-download-tiktok-videos') {
    return (
      <PageLayout title="Post Not Found" description="The blog post you are looking for does not exist.">
        <p>Sorry, we couldn't find that post. <Link href="/blog" className="text-pink-500">Return to Blog</Link></p>
      </PageLayout>
    );
  }

  return (
    <PageLayout 
      title={post.title} 
      description={post.description}
      lastUpdated={post.date}
    >
      <div className="not-prose mb-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-pink-500 hover:text-pink-600 font-medium transition-colors">
          <ArrowLeft size={20} />
          Back to Blog
        </Link>
      </div>
      
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      
      <div className="not-prose mt-12 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold text-xl">
          {post.author.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-gray-900 dark:text-white">Written by {post.author}</h4>
          <p className="text-sm text-gray-500">Content Writer & Social Media Expert at TikSaver</p>
        </div>
      </div>
    </PageLayout>
  );
}

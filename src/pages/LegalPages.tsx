import { PageLayout } from '../components/PageLayout';

export function About() {
  return (
    <PageLayout 
      title="About Us" 
      description="Learn more about TikSaver - The best TikTok Downloader"
    >
      <p>TikSaver was created with a simple mission: to provide the fastest, easiest, and most reliable way to download TikTok videos without watermarks.</p>
      
      <h2>Our Mission</h2>
      <p>We believe that users should have the ability to save their favorite content for offline viewing in the highest quality possible. Our tool is designed to be accessible to everyone, across all devices, completely free of charge.</p>

      <h2>Why Choose Us?</h2>
      <ul>
        <li><strong>Speed:</strong> We optimize our servers to ensure your downloads start instantly.</li>
        <li><strong>Quality:</strong> We always fetch the highest available quality for both video and audio.</li>
        <li><strong>Privacy:</strong> We don't track what you download or require you to create an account.</li>
      </ul>

      <p>Thank you for choosing TikSaver. If you have any feedback or suggestions, please don't hesitate to contact us.</p>
    </PageLayout>
  );
}

export function Contact() {
  return (
    <PageLayout 
      title="Contact Us" 
      description="Get in touch with the TikSaver team"
    >
      <p>We'd love to hear from you. Whether you have a question about features, trials, pricing, need a demo, or anything else, our team is ready to answer all your questions.</p>
      
      <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl mt-8">
        <h3 className="mt-0">Contact Information</h3>
        <p><strong>Email:</strong> support@tiksaver.com</p>
        <p><strong>Address:</strong> 123 Web Dev Lane, Tech City, TC 12345</p>
      </div>

      <p className="mt-8">We aim to respond to all inquiries within 24-48 hours.</p>
    </PageLayout>
  );
}

export function Disclaimer() {
  return (
    <PageLayout 
      title="Disclaimer" 
      description="Disclaimer for TikSaver"
    >
      <p>TikSaver is not affiliated with, endorsed by, or sponsored by TikTok or ByteDance Ltd.</p>
      <p>All names, logos, images, and brands are property of their respective owners. We do not host any copyrighted videos or images on our servers. All videos are downloaded directly from TikTok's CDN.</p>
      <p>By using TikSaver, you agree to take full responsibility for any downloaded content. We strongly advise users to respect the intellectual property rights of content creators and only download videos for personal, non-commercial use.</p>
    </PageLayout>
  );
}

export function DMCA() {
  return (
    <PageLayout 
      title="DMCA Policy" 
      description="DMCA Policy for TikSaver"
    >
      <p>TikSaver respects the intellectual property rights of others. Since we do not host any content on our servers and only act as a tool to access publicly available content from TikTok, we cannot take down content from the source.</p>
      
      <h2>Takedown Requests</h2>
      <p>If you are a copyright owner and you find your content being shared without permission, you must contact TikTok directly to have the content removed from their servers.</p>
      <p>Once the content is removed from TikTok, it will automatically become unavailable through TikSaver.</p>
    </PageLayout>
  );
}

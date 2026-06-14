import { PageLayout } from '../components/PageLayout';

export function PrivacyPolicy() {
  return (
    <PageLayout 
      title="Privacy Policy" 
      description="Privacy Policy for TikSaver TikTok Downloader"
      lastUpdated="October 15, 2026"
    >
      <h2>1. Introduction</h2>
      <p>Welcome to TikSaver. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we look after your personal data when you visit our website.</p>
      
      <h2>2. Information We Collect</h2>
      <p>We do not collect any personal information when you use our core services to download videos. We do not require registration or login.</p>
      <ul>
        <li><strong>Log Data:</strong> Like many site operators, we collect information that your browser sends whenever you visit our Site.</li>
        <li><strong>Cookies:</strong> We use cookies to improve your experience on our site, such as remembering your dark mode preference.</li>
      </ul>

      <h2>3. How We Use Your Information</h2>
      <p>Any information we collect is used strictly to improve the functionality and performance of our website. We do not sell, trade, or rent user data to third parties.</p>

      <h2>4. Third-Party Links</h2>
      <p>Our website may contain links to third-party websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.</p>

      <h2>5. Changes to This Privacy Policy</h2>
      <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
    </PageLayout>
  );
}

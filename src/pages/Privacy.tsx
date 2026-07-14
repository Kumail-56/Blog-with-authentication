import { ScrollToTop } from '@/components/common/ScrollToTop';

export default function Privacy() {
  return (
    <div className="container-prose py-12">
      <ScrollToTop />
      <h1 className="text-3xl font-bold text-ink-900 dark:text-white mb-2">Privacy Policy</h1>
      <p className="text-sm text-ink-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="prose-blog space-y-6">
        <section>
          <h2>1. Introduction</h2>
          <p>At Inkwell, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you use our platform.</p>
        </section>
        <section>
          <h2>2. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as your name, email address, and profile information when you create an account. We also collect usage data including articles you read, like, and bookmark.</p>
        </section>
        <section>
          <h2>3. How We Use Your Information</h2>
          <ul>
            <li>To provide and maintain our service</li>
            <li>To notify you about changes to our service</li>
            <li>To provide customer support</li>
            <li>To personalize your experience</li>
            <li>To detect and prevent fraud</li>
          </ul>
        </section>
        <section>
          <h2>4. Data Storage</h2>
          <p>Your data is stored securely using Firebase infrastructure. We use Firebase Authentication for user accounts and Firestore for data storage, both of which employ industry-standard security measures.</p>
        </section>
        <section>
          <h2>5. Cookies</h2>
          <p>We use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyze how you use our platform.</p>
        </section>
        <section>
          <h2>6. Your Rights</h2>
          <p>You have the right to access, update, or delete your personal information. You can manage your profile settings in the Settings page or contact us for assistance.</p>
        </section>
        <section>
          <h2>7. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at privacy@inkwell.com.</p>
        </section>
      </div>
    </div>
  );
}

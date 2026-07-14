import { ScrollToTop } from '@/components/common/ScrollToTop';

export default function Terms() {
  return (
    <div className="container-prose py-12">
      <ScrollToTop />
      <h1 className="text-3xl font-bold text-ink-900 dark:text-white mb-2">Terms & Conditions</h1>
      <p className="text-sm text-ink-400 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

      <div className="prose-blog space-y-6">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using Inkwell, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our service.</p>
        </section>
        <section>
          <h2>2. User Accounts</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must be at least 13 years old to create an account.</p>
        </section>
        <section>
          <h2>3. Content Guidelines</h2>
          <p>You retain ownership of content you publish on Inkwell. You agree not to post content that:</p>
          <ul>
            <li>Violates copyright or intellectual property rights</li>
            <li>Is defamatory, offensive, or harmful</li>
            <li>Contains spam or misleading information</li>
            <li>Promotes illegal activities</li>
          </ul>
        </section>
        <section>
          <h2>4. License to Content</h2>
          <p>By publishing content on Inkwell, you grant us a non-exclusive, royalty-free license to display and distribute your content on our platform.</p>
        </section>
        <section>
          <h2>5. Prohibited Conduct</h2>
          <p>You agree not to misuse the platform, including attempting to gain unauthorized access, interfering with other users, or using automated systems to scrape content.</p>
        </section>
        <section>
          <h2>6. Termination</h2>
          <p>We reserve the right to suspend or terminate your account if you violate these Terms. You may delete your account at any time.</p>
        </section>
        <section>
          <h2>7. Disclaimer</h2>
          <p>Inkwell is provided "as is" without warranties of any kind. We do not guarantee uninterrupted or error-free service.</p>
        </section>
        <section>
          <h2>8. Contact</h2>
          <p>For questions about these Terms, contact us at legal@inkwell.com.</p>
        </section>
      </div>
    </div>
  );
}

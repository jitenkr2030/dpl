function PrivacyPolicy() {
  try {
    return (
      <div className="py-16" data-name="privacy-policy" data-file="components/PrivacyPolicy.js">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
              Privacy Policy
            </h1>
            <p className="text-[var(--text-secondary)]">
              Last updated: August 23, 2025
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">1. Introduction</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  Digital IPL ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our e-sports platform and services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">2. Information We Collect</h2>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Personal Information</h3>
                  <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                    <li>Name, email address, phone number, and age</li>
                    <li>Gaming usernames and profile information</li>
                    <li>Tournament participation and match statistics</li>
                    <li>Team affiliations and competitive rankings</li>
                  </ul>
                  
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Usage Information</h3>
                  <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                    <li>Device information and IP addresses</li>
                    <li>Game performance data and match history</li>
                    <li>Platform interaction and viewing preferences</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">3. How We Use Information</h2>
                <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                  <li>Provide and maintain our e-sports platform services</li>
                  <li>Process tournament registrations and match scheduling</li>
                  <li>Calculate player statistics and maintain leaderboards</li>
                  <li>Send important notifications about tournaments and matches</li>
                  <li>Improve platform performance and user experience</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">4. Information Sharing</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                  We do not sell personal information. We may share information in these situations:
                </p>
                <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                  <li>With your consent for tournament broadcasts and publicity</li>
                  <li>For legal compliance with Indian gaming regulations</li>
                  <li>To protect platform integrity and prevent cheating</li>
                  <li>With service providers who assist in platform operations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">5. Data Security</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  We implement industry-standard security measures to protect your information. However, no method of transmission over the internet is 100% secure. We continuously monitor and update our security practices.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">6. Your Rights</h2>
                <ul className="list-disc list-inside text-[var(--text-secondary)] space-y-2">
                  <li>Access and update your personal information</li>
                  <li>Request deletion of your account and associated data</li>
                  <li>Opt-out of promotional communications</li>
                  <li>Data portability for tournament statistics</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">7. Contact Information</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  For questions about this Privacy Policy, contact us at privacy@digitalipl.com or through our support page.
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PrivacyPolicy component error:', error);
    return null;
  }
}

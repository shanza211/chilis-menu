import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wordpress';

export const revalidate = 86400; // Revalidate once per day

export const metadata: Metadata = {
    title: "Privacy Policy - Chili's Menu",
    description: "Privacy policy for ChilisMenu.us - Learn how we collect, use, and protect your personal information.",
};

export default async function PrivacyPolicyPage() {
    let pageData = null;
    try {
        pageData = await getPageBySlug('privacy-policy');
    } catch (error) {
        console.log('WordPress API unavailable, using static content');
    }

    // ContactPage schema
    const privacySchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Privacy Policy",
        "description": "Privacy policy for ChilisMenu.us",
        "url": "https://chilismenu.us/privacy-policy",
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
            />

            <div className="min-h-screen bg-gray-50">
                <div className="container-custom py-12 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 gradient-text">
                        Privacy Policy
                    </h1>

                    <div className="card p-8 prose max-w-none">
                        {pageData?.content ? (
                            <div dangerouslySetInnerHTML={{ __html: pageData.content }} />
                        ) : (
                            <>
                                <p className="text-sm text-gray-600 mb-8">
                                    Last Updated: December 22, 2024
                                </p>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        Welcome to ChilisMenu.us ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
                                    <h3 className="text-xl font-semibold mb-3">2.1 Personal Information</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        We may collect personal information that you voluntarily provide to us when you:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Contact us through our contact form</li>
                                        <li>Subscribe to our newsletter</li>
                                        <li>Use our meal planner tool</li>
                                        <li>Interact with our website</li>
                                    </ul>

                                    <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Automatically Collected Information</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        When you visit our website, we automatically collect certain information about your device, including:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>IP address</li>
                                        <li>Browser type and version</li>
                                        <li>Operating system</li>
                                        <li>Pages visited and time spent</li>
                                        <li>Referring website</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">We use the information we collect to:</p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Provide and maintain our website</li>
                                        <li>Respond to your inquiries and requests</li>
                                        <li>Send you newsletters and marketing communications (with your consent)</li>
                                        <li>Improve our website and user experience</li>
                                        <li>Analyze website usage and trends</li>
                                        <li>Protect against fraudulent or illegal activity</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">4. Cookies and Tracking Technologies</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">5. Third-Party Services</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        We may employ third-party companies and services to facilitate our website, including:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Google Analytics for website analytics</li>
                                        <li>Formspree or similar services for contact forms</li>
                                        <li>Content delivery networks (CDNs)</li>
                                    </ul>
                                    <p className="text-gray-700 leading-relaxed mt-4">
                                        These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">6. Data Security</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">7. Your Rights</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        Depending on your location, you may have the following rights regarding your personal information:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Access to your personal information</li>
                                        <li>Correction of inaccurate data</li>
                                        <li>Deletion of your personal information</li>
                                        <li>Objection to processing of your data</li>
                                        <li>Data portability</li>
                                        <li>Withdrawal of consent</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">8. Children's Privacy</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        Our website is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">9. Changes to This Privacy Policy</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">10. Contact Us</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        If you have any questions about this Privacy Policy, please contact us:
                                    </p>
                                    <ul className="list-none text-gray-700 space-y-2">
                                        <li>Email: privacy@chilismenu.us</li>
                                        <li>Contact Form: <a href="/contact" className="text-[var(--chilis-red)] hover:underline">chilismenu.us/contact</a></li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">11. Disclaimer</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        This website is not affiliated with, endorsed by, or sponsored by Chili's Grill & Bar or Brinker International. All product names, logos, and brands are property of their respective owners. This is an informational website providing menu information and resources.
                                    </p>
                                </section>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

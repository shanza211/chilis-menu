import { Metadata } from 'next';
import { getPageBySlug } from '@/lib/wordpress';

export const revalidate = 86400; // Revalidate once per day

export const metadata: Metadata = {
    title: "Terms and Conditions - Chili's Menu",
    description: "Terms and conditions for using ChilisMenu.us - Read our terms of service and usage guidelines.",
};

export default async function TermsAndConditionsPage() {
    let pageData = null;
    try {
        pageData = await getPageBySlug('terms-and-conditions');
    } catch (error) {
        console.log('WordPress API unavailable, using static content');
    }

    const termsSchema = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "Terms and Conditions",
        "description": "Terms and conditions for ChilisMenu.us",
        "url": "https://chilismenu.us/terms-and-conditions",
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
            />

            <div className="min-h-screen bg-gray-50">
                <div className="container-custom py-12 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 gradient-text">
                        Terms and Conditions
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
                                    <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        By accessing and using ChilisMenu.us (the "Website"), you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these Terms and Conditions, please do not use this Website.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        Permission is granted to temporarily access the materials (information or software) on ChilisMenu.us for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Modify or copy the materials</li>
                                        <li>Use the materials for any commercial purpose or public display</li>
                                        <li>Attempt to decompile or reverse engineer any software contained on the Website</li>
                                        <li>Remove any copyright or proprietary notations from the materials</li>
                                        <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">3. Disclaimer</h2>
                                    <h3 className="text-xl font-semibold mb-3">3.1 Affiliation</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        ChilisMenu.us is NOT affiliated with, endorsed by, or sponsored by Chili's Grill & Bar or Brinker International. This is an independent informational website providing menu information, prices, and resources for educational purposes.
                                    </p>

                                    <h3 className="text-xl font-semibold mb-3">3.2 Accuracy of Information</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        While we strive to provide accurate and up-to-date information about Chili's menu items, prices, and nutrition facts:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>Prices may vary by location and are subject to change without notice</li>
                                        <li>Menu items may not be available at all locations</li>
                                        <li>Nutritional information is approximate and may vary</li>
                                        <li>We recommend verifying information with your local Chili's restaurant before ordering</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">4. Limitation of Liability</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        In no event shall ChilisMenu.us or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ChilisMenu.us, even if ChilisMenu.us or an authorized representative has been notified orally or in writing of the possibility of such damage.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">5. Content Accuracy and Updates</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        The materials appearing on ChilisMenu.us could include technical, typographical, or photographic errors. ChilisMenu.us does not warrant that any of the materials on its website are accurate, complete, or current. ChilisMenu.us may make changes to the materials contained on its website at any time without notice.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">6. Links to Third-Party Websites</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        ChilisMenu.us may contain links to third-party websites or services that are not owned or controlled by us. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You acknowledge and agree that ChilisMenu.us shall not be responsible or liable for any damage or loss caused by or in connection with the use of any such content.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">7. User-Generated Content</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        By submitting content to ChilisMenu.us (including reviews, comments, or meal plans), you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, modify, and display such content. You represent and warrant that:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>You own or have the necessary rights to the content you submit</li>
                                        <li>Your content does not violate any third-party rights</li>
                                        <li>Your content is not defamatory, abusive, or otherwise objectionable</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">8. Intellectual Property</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        All trademarks, service marks, trade names, and logos displayed on this Website are proprietary to their respective owners. The use of any such marks without express permission is strictly prohibited.
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>"Chili's" and "Chili's Grill & Bar" are trademarks of Brinker International</li>
                                        <li>Our website content and design are protected by copyright</li>
                                        <li>Unauthorized use of Website content may violate copyright laws</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">9. Prohibited Uses</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        You may not use the Website:
                                    </p>
                                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                        <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                                        <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                                        <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                                        <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                                        <li>To submit false or misleading information</li>
                                        <li>To upload or transmit viruses or any other type of malicious code</li>
                                        <li>To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                                    </ul>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">10. Coupons and Promotional Codes</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        Coupons and promotional codes displayed on ChilisMenu.us are provided for informational purposes only. We do not guarantee their validity, acceptance, or availability. Coupon terms and conditions are subject to change without notice. Please verify coupon details with Chili's Grill & Bar before use.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">11. Nutritional and Dietary Information</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        Nutritional information provided on this Website is for general informational purposes only and should not be considered medical or dietary advice. If you have specific dietary requirements, allergies, or health concerns, please consult with a healthcare professional and verify information with the restaurant before ordering.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">12. Governing Law</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        These Terms and Conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">13. Changes to Terms</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        We reserve the right to modify these Terms and Conditions at any time. We will notify users of any material changes by posting the new Terms and Conditions on this page and updating the "Last Updated" date. Your continued use of the Website after any such changes constitutes your acceptance of the new Terms and Conditions.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">14. Severability</h2>
                                    <p className="text-gray-700 leading-relaxed">
                                        If any provision of these Terms and Conditions is found to be invalid or unenforceable, the remaining provisions shall continue to be valid and enforceable to the fullest extent permitted by law.
                                    </p>
                                </section>

                                <section className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4">15. Contact Information</h2>
                                    <p className="text-gray-700 leading-relaxed mb-4">
                                        If you have any questions about these Terms and Conditions, please contact us:
                                    </p>
                                    <ul className="list-none text-gray-700 space-y-2">
                                        <li>Email: legal@chilismenu.us</li>
                                        <li>Contact Form: <a href="/contact" className="text-[var(--chilis-red)] hover:underline">chilismenu.us/contact</a></li>
                                    </ul>
                                </section>

                                <section className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-lg">
                                    <h3 className="text-xl font-bold mb-3 text-yellow-900">⚠️ Important Notice</h3>
                                    <p className="text-yellow-800 leading-relaxed">
                                        By using ChilisMenu.us, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. This website is provided for informational purposes only and should not be considered as official information from Chili's Grill & Bar.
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

'use client';

import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { Metadata } from 'next';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Integration with Formspree or WordPress Forms
            const response = await fetch(process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || 'https://formspree.io/f/your-form-id', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus('idle'), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-b from-[#EE2722] to-[#D01F1A] text-white py-16">
                <div className="container-custom text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                        Contact Us
                    </h1>
                    <p className="text-xl opacity-90 max-w-3xl mx-auto">
                        Have questions about Chili's menu, prices, or nutrition? We're here to help!
                    </p>
                </div>
            </section>

            {/* Contact Information Cards */}
            <section className="section bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="card p-6 text-center">
                            <div className="w-16 h-16 bg-[#EE2722] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                <FaEnvelope className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Email Us</h3>
                            <a href="mailto:support@chilismenu.us" className="text-[#EE2722] hover:underline">
                                support@chilismenu.us
                            </a>
                            <p className="text-sm text-gray-600 mt-2">
                                We'll respond within 24 hours
                            </p>
                        </div>

                        <div className="card p-6 text-center">
                            <div className="w-16 h-16 bg-[#EE2722] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                <FaPhone className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Call Us</h3>
                            <a href="tel:+18001234567" className="text-[#EE2722] hover:underline">
                                1-800-123-4567
                            </a>
                            <p className="text-sm text-gray-600 mt-2">
                                Mon-Fri: 9AM - 6PM EST
                            </p>
                        </div>

                        <div className="card p-6 text-center">
                            <div className="w-16 h-16 bg-[#EE2722] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                <FaMapMarkerAlt className="text-2xl" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Visit Us</h3>
                            <p className="text-gray-700">
                                Find nearest Chili's
                            </p>
                            <p className="text-sm text-gray-600 mt-2">
                                Use store locator below
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className="section bg-gray-50">
                <div className="container-custom">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-3xl font-bold mb-6 gradient-text">
                                Send Us a Message
                            </h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="input"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="input"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                                        Subject *
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="input"
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="menu">Menu Inquiry</option>
                                        <option value="pricing">Pricing Question</option>
                                        <option value="nutrition">Nutrition Information</option>
                                        <option value="coupons">Coupons & Deals</option>
                                        <option value="feedback">Feedback</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold mb-2">
                                        Message *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={6}
                                        className="textarea"
                                        placeholder="How can we help you?"
                                    ></textarea>
                                </div>

                                {submitStatus === 'success' && (
                                    <div className="p-4 bg-green-100 text-green-700 rounded-lg">
                                        ✓ Message sent successfully! We'll get back to you soon.
                                    </div>
                                )}

                                {submitStatus === 'error' && (
                                    <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                                        ✗ Failed to send message. Please try again or email us directly.
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn btn-primary w-full text-lg py-4"
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>

                        {/* Map & Store Locator */}
                        <div>
                            <h2 className="text-3xl font-bold mb-6 gradient-text">
                                Find Chili's Near You
                            </h2>
                            <div className="card p-6 mb-6">
                                <p className="text-gray-700 mb-4">
                                    Looking for a Chili's restaurant near you? Use the map below to find the nearest location.
                                </p>
                                <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden" id="map">
                                    {/* Google Maps Embed */}
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2798901705!2d-74.25986548159144!3d40.69767006268428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Chili's Location Map"
                                    ></iframe>
                                </div>
                            </div>

                            {/* FAQ Quick Links */}
                            <div className="card p-6">
                                <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <a href="/menu-prices" className="text-[#EE2722] hover:underline flex items-center">
                                            <span className="mr-2">→</span>
                                            View Full Menu & Prices
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/coupons" className="text-[#EE2722] hover:underline flex items-center">
                                            <span className="mr-2">→</span>
                                            Latest Coupons & Deals
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/meal-planner" className="text-[#EE2722] hover:underline flex items-center">
                                            <span className="mr-2">→</span>
                                            Meal Planner Tool
                                        </a>
                                    </li>
                                    <li>
                                        <a href="/important-blogs" className="text-[#EE2722] hover:underline flex items-center">
                                            <span className="mr-2">→</span>
                                            Read Our Guides
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section bg-white">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center gradient-text">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        {[
                            {
                                question: "Is this the official Chili's website?",
                                answer: "No, this is an informational website about Chili's menu and prices. For official information, please visit chilis.com."
                            },
                            {
                                question: "Are the prices accurate?",
                                answer: "We strive to keep our prices as up-to-date as possible, but prices may vary by location. Please verify with your local Chili's restaurant."
                            },
                            {
                                question: "Where can I find nutrition information?",
                                answer: "Nutrition information is available on each menu item detail page. Click on any item from the menu to see full nutrition facts."
                            },
                            {
                                question: "Do the coupons work at all locations?",
                                answer: "Coupon availability may vary by location. Please check with your local Chili's before ordering."
                            },
                        ].map((faq, index) => (
                            <div key={index} className="card p-6">
                                <h3 className="text-lg font-bold mb-2">{faq.question}</h3>
                                <p className="text-gray-700">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

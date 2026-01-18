import React, { useState } from 'react';
import { Send, Mail, Phone, Clock, MapPin, MessageSquare, ChevronRight } from 'lucide-react';

interface ContactPageProps {
    onNavigate: (page: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const faqItems = [
        { question: 'How do I track my order?', link: 'faq' },
        { question: 'What is your return policy?', link: 'shipping' },
        { question: 'Do you ship internationally?', link: 'shipping' },
        { question: 'How do I find my size?', link: 'faq' }
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="border-b border-black py-16 md:py-24 px-8 md:px-16">
                <div className="max-w-6xl mx-auto">
                    <div className="max-w-2xl">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4 block animate-fade-in">
                            Get In Touch
                        </span>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-display italic leading-[0.95] mb-6 animate-fade-in-up">
                            We'd love to
                            <br />
                            hear from you.
                        </h1>
                        <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up delay-200">
                            Questions about an order? Need styling advice? Just want to say hi?
                            We're here for all of it.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="grid grid-cols-1 lg:grid-cols-3 border-b border-black">
                {/* Contact Info Column */}
                <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-black p-8 md:p-12 bg-[#F8F6F3]">
                    <h2 className="text-lg font-bold mb-8">Contact Information</h2>

                    <div className="space-y-8">
                        {/* Email */}
                        <div className="flex gap-4">
                            <div className="w-10 h-10 border border-black flex items-center justify-center flex-shrink-0">
                                <Mail className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">Email</p>
                                <a href="mailto:hello@keepstore.com" className="text-lg hover:underline">
                                    hello@keepstore.com
                                </a>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex gap-4">
                            <div className="w-10 h-10 border border-black flex items-center justify-center flex-shrink-0">
                                <Phone className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">Phone</p>
                                <a href="tel:+1-800-KEEP-555" className="text-lg hover:underline">
                                    1-800-KEEP-555
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div className="flex gap-4">
                            <div className="w-10 h-10 border border-black flex items-center justify-center flex-shrink-0">
                                <Clock className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">Hours</p>
                                <p className="text-lg">Mon–Fri: 9am–6pm PST</p>
                                <p className="text-sm text-gray-500">Sat–Sun: 10am–4pm PST</p>
                            </div>
                        </div>

                        {/* Headquarters */}
                        <div className="flex gap-4">
                            <div className="w-10 h-10 border border-black flex items-center justify-center flex-shrink-0">
                                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">Headquarters</p>
                                <p className="text-lg">Los Angeles, CA</p>
                                <p className="text-sm text-gray-500">468 N Robertson Blvd</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="mt-12 pt-8 border-t border-black/10">
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">Follow Us</p>
                        <div className="flex gap-4">
                            {['Instagram', 'TikTok', 'Twitter', 'Pinterest'].map((platform) => (
                                <a
                                    key={platform}
                                    href="#"
                                    className="text-sm text-gray-600 hover:text-black link-underline transition-colors"
                                >
                                    {platform}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Contact Form Column */}
                <div className="lg:col-span-2 p-8 md:p-12">
                    <h2 className="text-lg font-bold mb-8 flex items-center gap-3">
                        <MessageSquare className="w-5 h-5" strokeWidth={1.5} />
                        Send us a message
                    </h2>

                    {isSubmitted ? (
                        <div className="bg-green-50 border border-green-200 p-8 text-center animate-bounce-in">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <Send className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                            <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                                        Your Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                                    Subject *
                                </label>
                                <select
                                    required
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors bg-white"
                                >
                                    <option value="">Select a topic</option>
                                    <option value="order">Order Inquiry</option>
                                    <option value="product">Product Question</option>
                                    <option value="returns">Returns & Exchanges</option>
                                    <option value="styling">Styling Advice</option>
                                    <option value="press">Press & Partnerships</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                                    Message *
                                </label>
                                <textarea
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 border border-gray-200 focus:border-black transition-colors resize-none"
                                    placeholder="How can we help you?"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full md:w-auto px-10 py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors flex items-center justify-center gap-3 group"
                            >
                                Send Message
                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    )}
                </div>
            </section>

            {/* FAQ Shortcuts */}
            <section className="py-12 md:py-16 px-8 md:px-16 border-b border-black">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-lg font-bold mb-8">Quick Answers</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {faqItems.map((item) => (
                            <button
                                key={item.question}
                                onClick={() => onNavigate(item.link)}
                                className="flex items-center justify-between p-5 border border-gray-200 hover:border-black hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all group text-left"
                            >
                                <span className="font-medium">{item.question}</span>
                                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Store Locator CTA */}
            <section className="py-12 md:py-16 px-8 md:px-16 bg-black text-white">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-display italic mb-2">
                            Prefer to visit in person?
                        </h2>
                        <p className="text-gray-400">Find a Keep store near you.</p>
                    </div>
                    <button
                        onClick={() => onNavigate('stores')}
                        className="px-8 py-4 border border-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors flex items-center gap-3 group"
                    >
                        Store Locator
                        <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    </button>
                </div>
            </section>
        </main>
    );
};

import React from 'react';
import { ArrowRight, Leaf, Heart, Sparkles, Award } from 'lucide-react';

interface AboutPageProps {
    onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
    const values = [
        {
            icon: Leaf,
            title: 'Sustainability First',
            description: 'Every piece is crafted with the planet in mind. From organic materials to ethical manufacturing, we prioritize environmental responsibility at every step.'
        },
        {
            icon: Heart,
            title: 'Timeless Design',
            description: 'We reject fast fashion. Our designs are meant to be worn for years, not seasons. Quality construction ensures longevity.'
        },
        {
            icon: Sparkles,
            title: 'Premium Craftsmanship',
            description: 'Each garment is made by skilled artisans who take pride in their work. We partner with the finest workshops globally.'
        },
        {
            icon: Award,
            title: 'Transparent Pricing',
            description: 'No markups for middlemen. We work directly with manufacturers to bring you luxury quality at accessible prices.'
        }
    ];

    const milestones = [
        { year: '2019', event: 'Keep is founded in Los Angeles with a mission to redefine modern essentials.' },
        { year: '2020', event: 'Launched our first collection of 12 core pieces. Sold out in 48 hours.' },
        { year: '2021', event: 'Opened flagship stores in New York and London. Reached 100K customers.' },
        { year: '2022', event: 'Achieved B Corp certification. Launched fully carbon-neutral shipping.' },
        { year: '2023', event: 'Expanded to Tokyo and Paris. Introduced our recycled materials line.' },
        { year: '2024', event: 'Named "Best Sustainable Brand" by Fashion Forward. 1M+ customers served.' },
        { year: '2025', event: 'Celebrating our community with new collaborations and experiences.' }
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section — Full-bleed immersive */}
            <section className="relative h-[85vh] min-h-[600px] overflow-hidden border-b border-black">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2000&auto=format&fit=crop"
                        alt="Keep Studio"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                <div className="relative h-full flex flex-col justify-end p-8 md:p-16">
                    <div className="max-w-3xl animate-fade-in-up">
                        <span className="inline-block px-4 py-1 border border-white/40 text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                            Our Story
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-display italic leading-[0.9] mb-6">
                            Built for the
                            <br />
                            modern wardrobe.
                        </h1>
                        <p className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">
                            We believe in fewer, better things. Timeless essentials designed to last beyond trends.
                        </p>
                    </div>
                </div>

                {/* Floating Stats */}
                <div className="absolute bottom-8 right-8 hidden md:flex gap-8 text-white">
                    <div className="text-right animate-fade-in delay-300">
                        <p className="text-4xl font-display italic">1M+</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Customers</p>
                    </div>
                    <div className="text-right animate-fade-in delay-400">
                        <p className="text-4xl font-display italic">5</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Global Stores</p>
                    </div>
                    <div className="text-right animate-fade-in delay-500">
                        <p className="text-4xl font-display italic">2019</p>
                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Founded</p>
                    </div>
                </div>
            </section>

            {/* Brand Story Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 border-b border-black">
                <div className="p-8 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-black">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">The Beginning</span>
                    <h2 className="text-3xl md:text-4xl font-display italic mb-6">
                        Redefining what it means to dress well.
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Keep was born from a simple frustration: the modern wardrobe was broken. Fast fashion flooded our closets with disposable pieces while true luxury remained inaccessible. We saw a gap—and we filled it.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        Founded in 2019 in a small Los Angeles studio, we set out to create a new category: premium essentials. Pieces that combine the quality of luxury fashion with the accessibility of everyday wear. No logos, no trends—just timeless design and exceptional craftsmanship.
                    </p>
                    <button
                        onClick={() => onNavigate('catalog')}
                        className="self-start flex items-center gap-2 px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors group"
                    >
                        Shop Collection
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
                <div className="aspect-square md:aspect-auto">
                    <img
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop"
                        alt="Our workshop"
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 md:py-24 px-8 md:px-16 border-b border-black bg-[#F8F6F3]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">What We Stand For</span>
                        <h2 className="text-4xl md:text-5xl font-display italic mt-4">Our Values</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={value.title}
                                className="bg-white p-8 border border-black hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-all duration-300 group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="w-12 h-12 border border-black flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                                    <value.icon className="w-5 h-5" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-bold mb-3">{value.title}</h3>
                                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 border-b border-black">
                <div className="aspect-square md:aspect-auto order-2 md:order-1">
                    <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"
                        alt="Alex Chen, Founder"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="p-8 md:p-16 flex flex-col justify-center order-1 md:order-2 border-b md:border-b-0 md:border-l border-black">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Meet The Founder</span>
                    <h2 className="text-3xl md:text-4xl font-display italic mb-6">
                        "Fashion should simplify your life, not complicate it."
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Alex Chen spent a decade in luxury fashion before realizing the industry had lost its way. Overpriced, overbranded, and increasingly disconnected from real people's lives.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Keep was his answer: a brand built on substance over status. Every piece is designed in our LA studio, crafted by the same artisans who supply the world's top fashion houses, and sold directly to you.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                                alt="Alex Chen"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <p className="font-bold">Alex Chen</p>
                            <p className="text-sm text-gray-500">Founder & Creative Director</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-16 md:py-24 px-8 md:px-16 border-b border-black">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Our Journey</span>
                        <h2 className="text-4xl md:text-5xl font-display italic mt-4">Milestones</h2>
                    </div>

                    <div className="space-y-0">
                        {milestones.map((milestone, index) => (
                            <div
                                key={milestone.year}
                                className="flex gap-8 py-6 border-b border-gray-200 last:border-b-0 group hover:bg-gray-50 px-4 -mx-4 transition-colors"
                            >
                                <span className="text-3xl md:text-4xl font-display italic text-gray-200 group-hover:text-black transition-colors w-24 flex-shrink-0">
                                    {milestone.year}
                                </span>
                                <p className="text-gray-600 leading-relaxed pt-2">{milestone.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Press Section */}
            <section className="py-16 px-8 md:px-16 bg-black text-white border-b border-black">
                <div className="max-w-6xl mx-auto text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">As Featured In</span>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 mt-10 opacity-50">
                        <span className="text-2xl font-display italic">Vogue</span>
                        <span className="text-2xl font-display italic">GQ</span>
                        <span className="text-2xl font-display italic">WSJ</span>
                        <span className="text-2xl font-display italic">Hypebeast</span>
                        <span className="text-2xl font-display italic">Elle</span>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 px-8 md:px-16">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-display italic mb-6">
                        Ready to redefine your wardrobe?
                    </h2>
                    <p className="text-gray-600 mb-10 max-w-xl mx-auto">
                        Discover our collection of timeless essentials designed to last beyond seasons.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => onNavigate('catalog')}
                            className="px-10 py-5 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-colors group inline-flex items-center justify-center gap-3"
                        >
                            Shop Now
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => onNavigate('stores')}
                            className="px-10 py-5 border border-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors"
                        >
                            Visit a Store
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
};

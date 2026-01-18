import React, { useState } from 'react';
import { MapPin, Clock, Phone, ExternalLink, Calendar, ChevronRight, Navigation } from 'lucide-react';

interface StoreLocatorPageProps {
    onNavigate: (page: string) => void;
}

interface Store {
    id: number;
    name: string;
    city: string;
    country: string;
    address: string;
    phone: string;
    hours: { days: string; time: string }[];
    image: string;
    mapUrl: string;
    featured?: boolean;
    upcomingEvent?: string;
}

const STORES: Store[] = [
    {
        id: 1,
        name: 'Los Angeles Flagship',
        city: 'Los Angeles',
        country: 'USA',
        address: '468 N Robertson Blvd, West Hollywood, CA 90048',
        phone: '+1 310-555-0100',
        hours: [
            { days: 'Mon–Sat', time: '10am–7pm' },
            { days: 'Sunday', time: '11am–6pm' }
        ],
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop',
        mapUrl: 'https://maps.google.com/?q=468+N+Robertson+Blvd,+West+Hollywood,+CA',
        featured: true,
        upcomingEvent: 'Summer Collection Preview — Jan 25'
    },
    {
        id: 2,
        name: 'New York SoHo',
        city: 'New York',
        country: 'USA',
        address: '97 Crosby St, New York, NY 10012',
        phone: '+1 212-555-0200',
        hours: [
            { days: 'Mon–Sat', time: '10am–8pm' },
            { days: 'Sunday', time: '11am–7pm' }
        ],
        image: 'https://images.unsplash.com/photo-1567449303078-57ad995bd17a?q=80&w=1000&auto=format&fit=crop',
        mapUrl: 'https://maps.google.com/?q=97+Crosby+St,+New+York,+NY'
    },
    {
        id: 3,
        name: 'London Shoreditch',
        city: 'London',
        country: 'UK',
        address: '12 Redchurch St, Shoreditch, London E2 7DD',
        phone: '+44 20 7555 0300',
        hours: [
            { days: 'Mon–Sat', time: '10am–7pm' },
            { days: 'Sunday', time: '12pm–6pm' }
        ],
        image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1000&auto=format&fit=crop',
        mapUrl: 'https://maps.google.com/?q=12+Redchurch+St,+Shoreditch,+London',
        upcomingEvent: 'Sustainability Workshop — Feb 1'
    },
    {
        id: 4,
        name: 'Tokyo Shibuya',
        city: 'Tokyo',
        country: 'Japan',
        address: '1-23-16 Shibuya, Shibuya-ku, Tokyo 150-0002',
        phone: '+81 3-5555-0400',
        hours: [
            { days: 'Daily', time: '11am–9pm' }
        ],
        image: 'https://images.unsplash.com/photo-1528396518501-b53b655eb9b3?q=80&w=1000&auto=format&fit=crop',
        mapUrl: 'https://maps.google.com/?q=1-23-16+Shibuya,+Shibuya-ku,+Tokyo'
    },
    {
        id: 5,
        name: 'Paris Le Marais',
        city: 'Paris',
        country: 'France',
        address: '35 Rue de Turenne, 75003 Paris',
        phone: '+33 1 42 55 0500',
        hours: [
            { days: 'Mon–Sat', time: '10:30am–7:30pm' },
            { days: 'Sunday', time: 'Closed' }
        ],
        image: 'https://images.unsplash.com/photo-1555529771-7888783a18d3?q=80&w=1000&auto=format&fit=crop',
        mapUrl: 'https://maps.google.com/?q=35+Rue+de+Turenne,+75003+Paris',
        featured: true
    }
];

export const StoreLocatorPage: React.FC<StoreLocatorPageProps> = ({ onNavigate }) => {
    const [selectedCity, setSelectedCity] = useState<string | null>(null);

    const cities = Array.from(new Set(STORES.map(s => s.city)));
    const filteredStores = selectedCity
        ? STORES.filter(s => s.city === selectedCity)
        : STORES;

    return (
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="border-b border-black py-16 md:py-24 px-8 md:px-16 bg-[#F8F6F3]">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4 block animate-fade-in">
                                Visit Us
                            </span>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display italic leading-[0.95] mb-6 animate-fade-in-up">
                                Find your
                                <br />
                                nearest store.
                            </h1>
                            <p className="text-lg text-gray-600 leading-relaxed animate-fade-in-up delay-200 mb-8">
                                Experience our collections in person. Get personalized styling advice
                                from our team and discover exclusive in-store offerings.
                            </p>

                            {/* City Filter */}
                            <div className="flex flex-wrap gap-2 animate-fade-in-up delay-300">
                                <button
                                    onClick={() => setSelectedCity(null)}
                                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] border transition-all ${!selectedCity
                                            ? 'bg-black text-white border-black'
                                            : 'border-gray-300 hover:border-black'
                                        }`}
                                >
                                    All Stores
                                </button>
                                {cities.map(city => (
                                    <button
                                        key={city}
                                        onClick={() => setSelectedCity(city)}
                                        className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] border transition-all ${selectedCity === city
                                                ? 'bg-black text-white border-black'
                                                : 'border-gray-300 hover:border-black'
                                            }`}
                                    >
                                        {city}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="hidden lg:block relative h-80 bg-gray-100 border border-black overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <Navigation className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-sm text-gray-400">Interactive Map</p>
                                    <p className="text-xs text-gray-300">5 Global Locations</p>
                                </div>
                            </div>
                            {/* Decorative pins */}
                            <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-black rounded-full animate-pulse" />
                            <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-black rounded-full animate-pulse delay-100" />
                            <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-black rounded-full animate-pulse delay-200" />
                            <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-black rounded-full animate-pulse delay-300" />
                            <div className="absolute bottom-1/4 right-1/2 w-3 h-3 bg-black rounded-full animate-pulse delay-400" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stores Grid */}
            <section className="py-12 md:py-16 px-8 md:px-16">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-lg font-bold">
                            {selectedCity || 'All'} Stores
                            <span className="text-gray-400 font-normal ml-2">({filteredStores.length})</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredStores.map((store, index) => (
                            <div
                                key={store.id}
                                className="border border-black overflow-hidden hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)] transition-all duration-300 group"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Store Image */}
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={store.image}
                                        alt={store.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {store.featured && (
                                        <div className="absolute top-4 left-4 px-2 py-1 bg-black text-white text-[9px] font-bold uppercase tracking-wider">
                                            Flagship
                                        </div>
                                    )}
                                    {store.upcomingEvent && (
                                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                            <div className="flex items-center gap-2 text-white text-xs">
                                                <Calendar className="w-3 h-3" />
                                                <span>{store.upcomingEvent}</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Store Info */}
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">{store.name}</h3>
                                            <p className="text-sm text-gray-500">{store.city}, {store.country}</p>
                                        </div>
                                        <a
                                            href={store.mapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all"
                                        >
                                            <ExternalLink className="w-4 h-4" />
                                        </a>
                                    </div>

                                    <div className="space-y-3 text-sm">
                                        {/* Address */}
                                        <div className="flex gap-3">
                                            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                            <p className="text-gray-600">{store.address}</p>
                                        </div>

                                        {/* Hours */}
                                        <div className="flex gap-3">
                                            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                            <div className="text-gray-600">
                                                {store.hours.map((h, i) => (
                                                    <p key={i}>
                                                        <span className="font-medium">{h.days}:</span> {h.time}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="flex gap-3">
                                            <Phone className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                                            <a href={`tel:${store.phone}`} className="text-gray-600 hover:text-black">
                                                {store.phone}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Get Directions Button */}
                                    <a
                                        href={store.mapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 w-full flex items-center justify-center gap-2 py-3 border border-black text-xs font-bold uppercase tracking-[0.15em] hover:bg-black hover:text-white transition-colors group"
                                    >
                                        Get Directions
                                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-12 md:py-16 px-8 md:px-16 bg-[#F8F6F3] border-t border-b border-black">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-display italic text-center mb-12">
                        In-Store Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Personal Styling',
                                description: 'Book a free session with our style advisors for personalized recommendations.'
                            },
                            {
                                title: 'Click & Collect',
                                description: 'Order online and pick up in-store within 2 hours. Skip the shipping wait.'
                            },
                            {
                                title: 'Alterations',
                                description: 'Complimentary alterations on all full-price purchases for the perfect fit.'
                            }
                        ].map((service) => (
                            <div key={service.title} className="text-center p-6">
                                <h3 className="font-bold mb-3">{service.title}</h3>
                                <p className="text-sm text-gray-600">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-12 md:py-16 px-8 md:px-16 bg-black text-white">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-display italic mb-2">
                            Can't find what you're looking for?
                        </h2>
                        <p className="text-gray-400">Our customer service team is here to help.</p>
                    </div>
                    <button
                        onClick={() => onNavigate('contact')}
                        className="px-8 py-4 border border-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors"
                    >
                        Contact Us
                    </button>
                </div>
            </section>
        </main>
    );
};

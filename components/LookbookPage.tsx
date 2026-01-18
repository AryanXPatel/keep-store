import React from 'react';
import { Product } from '../types';
import { LOOKBOOKS, Lookbook } from '../data/lookbooks';
import { ArrowRight, ChevronRight } from 'lucide-react';

interface LookbookPageProps {
    onProductClick: (product: Product) => void;
    onNavigate: (page: string) => void;
}

export const LookbookPage: React.FC<LookbookPageProps> = ({ onProductClick, onNavigate }) => {
    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[400px] bg-black overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1558171813-4c088753af8f?q=80&w=1600&auto=format&fit=crop"
                    alt="Lookbook Hero"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] mb-4 opacity-80">
                        Collections
                    </span>
                    <h1 className="text-5xl md:text-7xl font-display italic font-bold mb-4">
                        Lookbook
                    </h1>
                    <p className="text-lg opacity-80 max-w-md">
                        Curated collections designed to inspire your personal style
                    </p>
                </div>
            </div>

            {/* Collections Grid */}
            <div className="py-16 px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {LOOKBOOKS.map((lookbook, idx) => (
                            <CollectionCard
                                key={lookbook.id}
                                lookbook={lookbook}
                                featured={idx === 0}
                                onExplore={() => { }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Featured Collection Detail */}
            {LOOKBOOKS.length > 0 && (
                <FeaturedCollection
                    lookbook={LOOKBOOKS[0]}
                    onProductClick={onProductClick}
                />
            )}

            {/* CTA Banner */}
            <div className="bg-black text-white py-16 px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-display italic font-bold mb-4">
                    Shop the Full Collection
                </h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    Explore all our pieces and find your perfect fit
                </p>
                <button
                    onClick={() => onNavigate('catalog')}
                    className="px-8 py-4 border border-white text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors inline-flex items-center gap-2"
                >
                    View Catalog
                    <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

// Collection Card Component
interface CollectionCardProps {
    lookbook: Lookbook;
    featured?: boolean;
    onExplore: () => void;
}

const CollectionCard: React.FC<CollectionCardProps> = ({ lookbook, featured, onExplore }) => {
    return (
        <div
            className={`group relative overflow-hidden cursor-pointer ${featured ? 'md:col-span-2 lg:col-span-2 aspect-[2/1]' : 'aspect-square'
                }`}
            onClick={onExplore}
        >
            <img
                src={lookbook.coverImage}
                alt={lookbook.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                    {lookbook.subtitle}
                </span>
                <h3 className="text-2xl md:text-3xl font-display italic font-bold mt-2 mb-3">
                    {lookbook.title}
                </h3>
                <p className="text-sm text-white/70 mb-4 max-w-md line-clamp-2">
                    {lookbook.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider group-hover:gap-3 transition-all">
                    Explore
                    <ChevronRight className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
};

// Featured Collection Component
interface FeaturedCollectionProps {
    lookbook: Lookbook;
    onProductClick: (product: Product) => void;
}

const FeaturedCollection: React.FC<FeaturedCollectionProps> = ({ lookbook, onProductClick }) => {
    return (
        <div className="border-t border-b border-black">
            {/* Header */}
            <div className="py-8 px-6 border-b border-black flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                        Shop the Look
                    </span>
                    <h2 className="text-2xl font-display italic font-bold mt-2">{lookbook.title}</h2>
                </div>
            </div>

            {/* Products Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 border-l border-black">
                {lookbook.products.slice(0, 4).map(product => (
                    <button
                        key={product.id}
                        onClick={() => onProductClick(product)}
                        className="aspect-square border-r border-b border-black p-6 md:p-8 flex flex-col items-center justify-center bg-white group hover:bg-gray-50 transition-colors"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-3/4 object-contain mb-4 group-hover:scale-105 transition-transform duration-300"
                        />
                        <h4 className="text-sm font-medium text-center group-hover:underline">{product.name}</h4>
                        <p className="text-sm text-gray-500 mt-1">${product.price}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

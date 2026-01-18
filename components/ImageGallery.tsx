import React, { useState, useRef } from 'react';
import { ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageGalleryProps {
    images: string[];
    productName: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, productName }) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
    const imageRef = useRef<HTMLDivElement>(null);

    // Ensure we have at least one image
    const galleryImages = images.length > 0 ? images : ['/placeholder.jpg'];
    const currentImage = galleryImages[selectedIndex];

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!imageRef.current || !isZoomed) return;

        const rect = imageRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setZoomPosition({ x, y });
    };

    const handlePrevious = () => {
        setSelectedIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setSelectedIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Main Image Container */}
            <div className="relative">
                <div
                    ref={imageRef}
                    className="relative aspect-[4/5] bg-[#FAFAF8] overflow-hidden cursor-zoom-in group border border-gray-100"
                    onMouseEnter={() => setIsZoomed(true)}
                    onMouseLeave={() => setIsZoomed(false)}
                    onMouseMove={handleMouseMove}
                >
                    {/* Main Image */}
                    <img
                        src={currentImage}
                        alt={`${productName} - View ${selectedIndex + 1}`}
                        className={`w-full h-full object-contain transition-transform duration-300 ease-out ${isZoomed ? 'scale-150' : 'scale-100'
                            }`}
                        style={
                            isZoomed
                                ? {
                                    transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                                }
                                : undefined
                        }
                        draggable={false}
                    />

                    {/* Zoom Indicator */}
                    <div
                        className={`absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm border border-gray-200 text-xs font-medium text-gray-600 transition-opacity duration-300 ${isZoomed ? 'opacity-0' : 'opacity-100'
                            }`}
                    >
                        <ZoomIn className="w-4 h-4" strokeWidth={1.5} />
                        <span>Hover to zoom</span>
                    </div>

                    {/* Navigation Arrows */}
                    {galleryImages.length > 1 && (
                        <>
                            <button
                                onClick={handlePrevious}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black hover:text-white hover:border-black"
                                aria-label="Previous image"
                            >
                                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                            </button>
                            <button
                                onClick={handleNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm border border-gray-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black hover:text-white hover:border-black"
                                aria-label="Next image"
                            >
                                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                            </button>
                        </>
                    )}
                </div>

                {/* Image Counter */}
                {galleryImages.length > 1 && (
                    <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm border border-gray-200 text-xs font-bold tracking-wider">
                        {selectedIndex + 1} / {galleryImages.length}
                    </div>
                )}
            </div>

            {/* Thumbnails */}
            {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {galleryImages.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedIndex(index)}
                            className={`flex-shrink-0 w-20 h-24 border-2 transition-all duration-300 overflow-hidden ${selectedIndex === index
                                    ? 'border-black'
                                    : 'border-gray-200 hover:border-gray-400'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`${productName} - Thumbnail ${index + 1}`}
                                className="w-full h-full object-cover"
                                draggable={false}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

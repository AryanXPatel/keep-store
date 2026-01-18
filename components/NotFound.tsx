import React from 'react';
import { Search as SearchIcon, ArrowRight } from 'lucide-react';

interface NotFoundProps {
    onGoHome: () => void;
    onGoCatalog: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome, onGoCatalog }) => {
    return (
        <div className="min-h-[calc(100vh-128px)] flex flex-col items-center justify-center p-8 text-center">
            {/* Large 404 */}
            <div className="relative mb-8">
                <span className="text-[150px] md:text-[200px] font-display italic font-bold text-gray-100 leading-none select-none">
                    404
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                    <SearchIcon className="w-16 h-16 text-gray-300" strokeWidth={1} />
                </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-medium mb-4">Page Not Found</h1>
            <p className="text-gray-500 max-w-md mb-8">
                The page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={onGoHome}
                    className="px-8 py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors"
                >
                    Return Home
                    <ArrowRight className="w-4 h-4" />
                </button>
                <button
                    onClick={onGoCatalog}
                    className="px-8 py-4 border border-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors"
                >
                    Browse Catalog
                </button>
            </div>
        </div>
    );
};

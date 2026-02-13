import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = () => {
    const [activePage, setActivePage] = useState(1);

    return (
        <div className="flex items-center justify-center py-12 gap-2" data-aos="fade-up">
            <button
                onClick={() => setActivePage(prev => Math.max(1, prev - 1))}
                className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all cursor-pointer"
            >
                <ChevronLeft size={20} />
            </button>

            {[1, 2, 3].map(page => (
                <button
                    key={page}
                    onClick={() => setActivePage(page)}
                    className={`h-10 w-10 rounded-lg font-bold transition-all cursor-pointer ${activePage === page
                        ? 'bg-primary text-white font-black'
                        : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    {page}
                </button>
            ))}

            <span className="px-2 text-gray-400">...</span>

            <button
                onClick={() => setActivePage(12)}
                className={`h-10 w-10 rounded-lg font-bold transition-all cursor-pointer ${activePage === 12
                    ? 'bg-primary text-white font-black'
                    : 'text-gray-600 hover:bg-gray-100'}`}
            >
                12
            </button>

            <button
                onClick={() => setActivePage(prev => Math.min(12, prev + 1))}
                className="flex items-center justify-center h-10 w-10 rounded-lg border border-gray-200 text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all cursor-pointer"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

export default Pagination;

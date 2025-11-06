
import React from 'react';

const portfolioItems = [
    { id: 1, category: 'Branding', imageUrl: 'https://picsum.photos/seed/brand1/600/400', title: 'TechCorp Rebrand' },
    { id: 2, category: 'UI/UX', imageUrl: 'https://picsum.photos/seed/uiux1/600/400', title: 'Fintech Mobile App' },
    { id: 3, category: 'Illustration', imageUrl: 'https://picsum.photos/seed/illust1/600/400', title: 'Children\'s Book Illustrations' },
    { id: 4, category: 'Web Design', imageUrl: 'https://picsum.photos/seed/web1/600/400', title: 'E-commerce Website' },
    { id: 5, category: 'Branding', imageUrl: 'https://picsum.photos/seed/brand2/600/400', title: 'Coffee Shop Identity' },
    { id: 6, category: 'UI/UX', imageUrl: 'https://picsum.photos/seed/uiux2/600/400', title: 'SaaS Dashboard Design' },
];

export const Portfolio: React.FC = () => {
    return (
    <div className="lg:pl-36 max-w-7xl mx-auto animate-fade-in">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-brand-text-primary">Portfolio</h1>
            <p className="text-brand-text-secondary mt-2">A selection of recent design projects.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map(item => (
                <div key={item.id} className="group relative overflow-hidden rounded-xl bg-brand-secondary">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                        <p className="text-sm text-brand-accent font-semibold">{item.category}</p>
                        <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
                    </div>
                </div>
            ))}
        </div>
    </div>
    );
};

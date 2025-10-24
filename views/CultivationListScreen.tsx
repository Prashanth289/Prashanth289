import React, { useState } from 'react';
import { cultivationArticles } from '../data/mockData';
import type { CultivationArticle } from '../types';
import { ArrowLeftIcon } from '../components/icons';

const categories = ['Crops', 'Vegetables', 'Flowers', 'Fruits'];

const CategoryPill: React.FC<{ name: string, isActive: boolean, onClick: () => void }> = ({ name, isActive, onClick }) => (
    <button onClick={onClick} className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors flex-shrink-0 ${isActive ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
        {name}
    </button>
);

const ArticleCard: React.FC<{ article: CultivationArticle, onClick: () => void }> = ({ article, onClick }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-3 flex items-center gap-4">
        <img src={article.imageUrl} alt={article.title} className="w-24 h-24 rounded-lg object-cover" />
        <div className="flex-grow">
            <h3 className="font-bold text-gray-800 text-lg mb-1">{article.title}</h3>
            <p className="text-gray-500 text-sm mb-3 leading-snug">{article.shortDescription}</p>
            <button onClick={onClick} className="bg-green-100 text-green-700 font-semibold px-4 py-1.5 rounded-md text-sm hover:bg-green-200">
                Read Details
            </button>
        </div>
    </div>
);

interface CultivationListScreenProps {
    onBack: () => void;
    onArticleClick: (article: CultivationArticle) => void;
}

const CultivationListScreen: React.FC<CultivationListScreenProps> = ({ onBack, onArticleClick }) => {
    const [activeCategory, setActiveCategory] = useState('Crops');

    const filteredArticles = cultivationArticles.filter(a => a.category === activeCategory);

    return (
        <div className="max-w-md mx-auto min-h-screen bg-gray-50">
             <header className="sticky top-0 bg-gray-50/80 backdrop-blur-sm z-10 p-4 flex justify-between items-center">
                <button onClick={onBack} className="p-2">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800">Cultivation Process</h1>
                <div className="w-10"></div>
            </header>

            <div className="px-4 pb-4">
                <div className="flex space-x-2 overflow-x-auto pb-3 -mx-4 px-4">
                    {categories.map(cat => 
                        <CategoryPill 
                            key={cat} 
                            name={cat} 
                            isActive={activeCategory === cat} 
                            onClick={() => setActiveCategory(cat)} 
                        />
                    )}
                </div>
            </div>

            <main className="p-4 pt-0 space-y-4">
                {filteredArticles.map(article => 
                    <ArticleCard key={article.id} article={article} onClick={() => onArticleClick(article)} />
                )}
            </main>
        </div>
    );
};

export default CultivationListScreen;

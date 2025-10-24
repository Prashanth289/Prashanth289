import React from 'react';
import type { CultivationArticle } from '../types';
import { ArrowLeftIcon } from '../components/icons';

interface CultivationDetailScreenProps {
    article: CultivationArticle;
    onBack: () => void;
}

const CultivationDetailScreen: React.FC<CultivationDetailScreenProps> = ({ article, onBack }) => {
    return (
        <div className="max-w-md mx-auto min-h-screen bg-white">
            <header className="sticky top-0 bg-white/80 backdrop-blur-sm z-10 p-4 flex items-center justify-between border-b border-gray-100">
                <button onClick={onBack} className="p-2">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 truncate px-2">{article.title}</h1>
                <div className="w-10 invisible"></div>
            </header>

            <main className="p-4">
                <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">{article.title} in Bangladesh</h1>
                <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
                    <span className="bg-green-100 text-green-700 font-semibold px-3 py-1 rounded">{article.category}</span>
                    <span>{article.date}</span>
                </div>

                <img src={article.imageUrl} alt={article.title} className="w-full h-48 rounded-lg object-cover mb-4" />

                <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
                    {article.content.map((item, index) => {
                        if (item.type === 'heading') {
                            return <h2 key={index} className="text-green-700 font-bold text-lg mt-5 mb-2">{item.text}</h2>
                        }
                        if (item.type === 'paragraph') {
                            return <p key={index}>{item.text}</p>
                        }
                        return null;
                    })}
                </div>
            </main>
        </div>
    );
};

export default CultivationDetailScreen;
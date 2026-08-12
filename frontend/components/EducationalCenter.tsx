

import React, { useState, useMemo } from 'react';
import { ARTICLES_DATA } from '../constants';
import type { Article } from '../types';
import MortarBoardIcon from './icons/MortarBoardIcon';
import XIcon from './icons/XIcon';
import { Search, BookOpen, Filter } from 'lucide-react';

const ArticleModal: React.FC<{ article: Article; onClose: () => void }> = ({ article, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-view-enter" onClick={onClose}>
            <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="relative flex-shrink-0">
                    <img src={article.imageUrl} alt={article.title} className="w-full h-56 object-cover" />
                    <button onClick={onClose} className="absolute top-3 right-3 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-all backdrop-blur-md">
                        <XIcon className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-3 left-4">
                        <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-600 text-white shadow-lg">
                            {article.category}
                        </span>
                    </div>
                </div>
                <div className="p-6 flex-grow overflow-y-auto space-y-4">
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">{article.title}</h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium italic border-l-2 border-emerald-500 pl-3">
                        {article.summary}
                    </p>
                    <div className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed text-sm pt-2 space-y-2">
                        {article.content}
                    </div>
                </div>
                <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 text-right flex-shrink-0 bg-slate-50 dark:bg-slate-900/50">
                    <button onClick={onClose} className="px-5 py-2 font-bold text-xs text-slate-700 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 rounded-full transition-all">
                        დახურვა
                    </button>
                </div>
            </div>
        </div>
    );
};

const EducationalCenter: React.FC = () => {
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string>('ყველა');

    const categories = useMemo(() => {
        const set = new Set(ARTICLES_DATA.map(a => a.category));
        return ['ყველა', ...Array.from(set)];
    }, []);

    const filteredArticles = useMemo(() => {
        return ARTICLES_DATA.filter(article => {
            const matchesCategory = activeCategory === 'ყველა' || article.category === activeCategory;
            const matchesSearch = searchQuery === '' || 
                article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                article.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                article.content.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [searchQuery, activeCategory]);

    return (
        <>
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <MortarBoardIcon className="w-7 h-7 text-emerald-500" />
                        აგრო-აკადემია და სახელმძღვანელოები
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
                        პრაქტიკული სტატიები, დაავადებათა ბრძოლის მეთოდები და თანამედროვე ტექნოლოგიები.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="space-y-3">
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="ძიება სტატიებში (მაგ. ფიტოფთორა, ვენახი, სასუქი)..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                        />
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                                    activeCategory === cat
                                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Articles Grid */}
                {filteredArticles.length === 0 ? (
                    <div className="text-center py-12 bg-slate-100/50 dark:bg-slate-800/20 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                        <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-2 opacity-60" />
                        <p className="font-semibold text-slate-700 dark:text-slate-300">სტატია ვერ მოიძებნა</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">სცადეთ შეცვალოთ საძიებო სიტყვა ან კატეგორია.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {filteredArticles.map(article => (
                            <div 
                                key={article.id}
                                onClick={() => setSelectedArticle(article)}
                                className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/80 overflow-hidden cursor-pointer group hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                            >
                                <div className="relative h-44 overflow-hidden">
                                    <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-3 left-3">
                                        <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-950/70 text-emerald-400 backdrop-blur-md border border-emerald-500/30">
                                            {article.category}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors leading-snug">
                                        {article.title}
                                    </h3>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 flex-grow line-clamp-3 leading-relaxed">
                                        {article.summary}
                                    </p>
                                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                        <span>კითხვის დრო: ~3 წთ</span>
                                        <span className="group-hover:translate-x-1 transition-transform">სრულად წაკითხვა &rarr;</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            {selectedArticle && <ArticleModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />}
        </>
    );
};

export default EducationalCenter;
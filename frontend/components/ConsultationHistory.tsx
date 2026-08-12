import React, { useState, useEffect } from 'react';
import type { Consultation } from '../types';
import BookOpenIcon from './icons/BookOpenIcon';
import TrashIcon from './icons/TrashIcon';
import TeseIcon from './icons/TeseIcon';
import ImagePreviewModal from './ImagePreviewModal';
import WandSparklesIcon from './icons/WandSparklesIcon';
import SkeletonLoader from './SkeletonLoader';

interface ConsultationHistoryProps {
    consultations: Consultation[];
    onViewConsultation: (id: string) => void;
    onClearHistory: () => void;
    onDeleteConsultation: (id: string) => void;
    onStartNew: () => void;
}

const getSeverityClasses = (score: number): string => {
    if (score >= 8) return 'bg-red-500';
    if (score >= 5) return 'bg-yellow-500';
    return 'bg-[#3BAE4A]';
};

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "";

const ConsultationHistorySkeleton: React.FC = () => (
    <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-start gap-4 p-3">
                <SkeletonLoader className="w-16 h-16 rounded-md flex-shrink-0" />
                <div className="flex-grow min-w-0 mt-1 space-y-2">
                    <SkeletonLoader className="h-5 w-3/4" />
                    <SkeletonLoader className="h-4 w-1/2" />
                    <SkeletonLoader className="h-4 w-full" />
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium text-right flex-shrink-0 hidden sm:block self-start mt-1.5">
                    <SkeletonLoader className="h-4 w-20" />
                </div>
            </div>
        ))}
    </div>
);

const ConsultationHistory: React.FC<ConsultationHistoryProps> = ({
    consultations,
    onViewConsultation,
    onClearHistory,
    onDeleteConsultation,
    onStartNew,
}) => {
    const [viewingImage, setViewingImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Simulate initial loading
        const timer = setTimeout(() => setIsLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    const filteredConsultations = consultations.filter(c => {
        const query = searchTerm.toLowerCase();
        const crop = (c.advice?.user_inputs?.crop || '').toLowerCase();
        const location = (c.advice?.user_inputs?.location || '').toLowerCase();
        const desc = (c.advice?.short_description || '').toLowerCase();
        return crop.includes(query) || location.includes(query) || desc.includes(query);
    });

    const sortedConsultations = [...filteredConsultations].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                            <BookOpenIcon className="w-7 h-7 text-[#3BAE4A]" />
                            კონსულტაციების ისტორია
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">ნახეთ და მართეთ თქვენი წინა კონსულტაციები.</p>
                    </div>
                    {consultations.length > 0 && (
                        <button
                            onClick={onClearHistory}
                            className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors px-3 py-2 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-red-900/30 dark:hover:bg-red-900/50 border border-transparent self-start sm:self-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 dark:focus-visible:ring-offset-gray-800 cursor-pointer"
                        >
                            <TrashIcon className="w-5 h-5" />
                            <span>ისტორიის გასუფთავება</span>
                        </button>
                    )}
                </div>

                {consultations.length > 0 && (
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="ძებნა მცენარით, რეგიონით ან აღწერით..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#3BAE4A] text-sm shadow-sm transition-all"
                        />
                    </div>
                )}

                {isLoading ? (
                    <ConsultationHistorySkeleton />
                ) : sortedConsultations.length > 0 ? (
                    <div className="space-y-3">
                        {sortedConsultations.map(consultation => (
                            <div
                                key={consultation.id}
                                className="group rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors flex justify-between items-start gap-3"
                            >
                                <button
                                    onClick={() => onViewConsultation(consultation.id)}
                                    className="flex items-start gap-4 flex-grow cursor-pointer min-w-0 p-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3BAE4A] w-full text-left"
                                >
                                    {consultation.image_url || consultation.imagePreview ? (
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const url = consultation.image_url
                                                    ? `${API_BASE_URL}${consultation.image_url}`
                                                    : consultation.imagePreview!;
                                                setViewingImage(url);
                                            }}
                                            className="flex-shrink-0 appearance-none bg-transparent border-none p-0 cursor-pointer group/img rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3BAE4A] dark:focus-visible:ring-offset-gray-800"
                                            aria-label="სურათის გადიდება"
                                        >
                                            <img
                                                src={consultation.image_url ? `${API_BASE_URL}${consultation.image_url}` : consultation.imagePreview!}
                                                alt={consultation.advice.user_inputs.crop}
                                                className="w-16 h-16 rounded-md object-cover bg-gray-100 dark:bg-gray-600 group-hover/img:scale-105 transform transition-transform duration-200"
                                            />
                                        </div>
                                    ) : (
                                        <div className="w-16 h-16 rounded-md bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                                            <TeseIcon className="w-12 h-12 opacity-50" />
                                        </div>
                                    )}
                                    <div className="flex-grow min-w-0 mt-1">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-shrink-0" title={`სიმძიმე: /10`}>
                                                <span className="w-3 h-3 rounded-full block"></span>
                                            </div>
                                            <p className="text-lg font-bold text-gray-800 dark:text-gray-200 truncate">{consultation.advice.user_inputs.crop}</p>
                                        </div>
                                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">{consultation.advice.user_inputs.location}</p>
                                        <p className="font-medium text-gray-600 dark:text-gray-300 mt-1.5 text-sm truncate">{consultation.advice.short_description}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 sm:hidden">
                                            {new Date(consultation.date).toLocaleDateString('ka-GE', { month: 'short', day: 'numeric' })}
                                        </p>
                                    </div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 font-medium text-right flex-shrink-0 hidden sm:block self-start mt-1.5">
                                        {new Date(consultation.date).toLocaleDateString('ka-GE', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </div>
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteConsultation(consultation.id);
                                    }}
                                    className="flex-shrink-0 m-3 p-2 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-100 dark:hover:text-red-400 dark:hover:bg-red-900/50 transition-colors self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 dark:focus-visible:ring-offset-gray-800"
                                    aria-label="კონსულტაციის წაშლა"
                                >
                                    <TrashIcon className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 px-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-800/20">
                        <div className="relative inline-block">
                            <div className="absolute -inset-2 bg-gradient-to-br from-green-200 to-cyan-200 dark:from-green-800 dark:to-cyan-800 opacity-20 blur-xl rounded-full"></div>
                            <TeseIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto opacity-70 relative" />
                        </div>
                        <h3 className="mt-4 text-lg font-medium text-gray-800 dark:text-white">თქვენი აგრო-ისტორია აქ დაიწერება</h3>
                        <p className="mt-1 text-gray-500 dark:text-gray-400">დაიწყეთ პირველი კონსულტაცია და შექმენით თქვენი ციფრული დღიური.</p>
                        <div className="mt-6">
                            <button
                                onClick={onStartNew}
                                className="bg-[#3BAE4A] text-white font-bold py-2.5 px-6 rounded-full text-base hover:bg-[#2f8a3b] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300 dark:focus:ring-green-800 inline-flex items-center gap-2"
                            >
                                <WandSparklesIcon className="w-5 h-5" />
                                პირველი კონსულტაციის დაწყება
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {viewingImage && <ImagePreviewModal imageUrl={viewingImage} onClose={() => setViewingImage(null)} />}
        </>
    );
};

export default ConsultationHistory;

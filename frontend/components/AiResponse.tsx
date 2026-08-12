import React, { useState } from 'react';
import type { Consultation, Feedback, ToastContextType, ImageFile } from '../types';
import TeseIcon from './icons/TeseIcon';
import StarIcon from './icons/StarIcon';
import Chat from './Chat';
import ReportModal from './ReportModal';
import { FEEDBACK_TAGS } from '../constants';


const FeedbackRating: React.FC<{ feedback?: Feedback, onRate: (feedback: Feedback) => void }> = ({ feedback, onRate }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [comment, setComment] = useState("");

    const handleSetRating = (newRating: number) => {
        setRating(newRating);
        setSelectedTags([]); 
    };

    const toggleTag = (tag: string) => {
        setSelectedTags(prev => 
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const handleSubmit = () => {
        if (rating > 0) {
            onRate({ rating, tags: selectedTags, comment });
        }
    };

    if (feedback) {
        return (
            <div className="text-center p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl backdrop-blur-sm">
                <p className="font-semibold text-emerald-400">მადლობა შეფასებისთვის!</p>
                <div className="flex justify-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                        <StarIcon key={i} className="w-6 h-6 text-yellow-400" filled={i < feedback.rating} />
                    ))}
                </div>
            </div>
        );
    }

    const TagButton: React.FC<{ tag: string }> = ({ tag }) => {
        const isSelected = selectedTags.includes(tag);
        return (
            <button
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                    isSelected 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                }`}
            >
                {tag}
            </button>
        );
    };

    return (
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-6 backdrop-blur-sm">
            <h4 className="font-semibold text-white text-center text-lg">
                {rating > 0 ? 'გთხოვთ, დააკონკრეტოთ შეფასება' : 'რამდენად სასარგებლო იყო ეს რჩევა?'}
            </h4>
            
            <div 
                className="flex justify-center gap-3"
                onMouseLeave={() => setHoverRating(0)}
            >
                {[...Array(5)].map((_, i) => {
                    const currentRating = i + 1;
                    return (
                        <button
                            key={i}
                            type="button"
                            className="text-gray-600 hover:text-yellow-400 transition-colors focus:outline-none"
                            onMouseEnter={() => setHoverRating(currentRating)}
                            onClick={() => handleSetRating(currentRating)}
                            aria-label={`Rate ${currentRating} stars`}
                        >
                            <StarIcon 
                                className={`w-10 h-10 transform hover:scale-110 transition-transform ${
                                    (hoverRating >= currentRating || rating >= currentRating) ? 'text-yellow-400' : ''
                                }`} 
                                filled={hoverRating >= currentRating || rating >= currentRating}
                            />
                        </button>
                    );
                })}
            </div>

            {rating > 0 && (
                <div className="animate-view-enter text-left space-y-5 pt-4 border-t border-white/10">
                    <div>
                        <h5 className="font-semibold text-sm mb-3 text-gray-300">რა მოგეწონათ?</h5>
                        <div className="flex flex-wrap gap-2">
                            {FEEDBACK_TAGS.positive.map(tag => <TagButton key={tag} tag={tag} />)}
                        </div>
                    </div>
                     <div>
                        <h5 className="font-semibold text-sm mb-3 text-gray-300">რა საჭიროებს გაუმჯობესებას?</h5>
                        <div className="flex flex-wrap gap-2">
                            {FEEDBACK_TAGS.negative.map(tag => <TagButton key={tag} tag={tag} />)}
                        </div>
                    </div>
                    <div>
                        <textarea
                            rows={3}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="თქვენი კომენტარი..."
                            className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                        />
                    </div>
                    <button 
                        onClick={handleSubmit} 
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-lg"
                    >
                        შეფასების გაგზავნა
                    </button>
                </div>
            )}
        </div>
    );
}

interface AiResponseProps {
    consultation: Consultation;
    onBackToHistory: () => void;
    onRate: (feedback: Feedback) => void;
    onEdit: (consultation: Consultation) => void;
    addToast: ToastContextType['addToast'];
    onSendMessage: (consultationId: string, messageText: string, image: ImageFile | null) => Promise<void>;
    isChatLoading: boolean;
}

const AiResponse: React.FC<AiResponseProps> = ({ consultation, onBackToHistory, onRate, onEdit, addToast, onSendMessage, isChatLoading }) => {
    const [isReportModalOpen, setIsReportModalOpen] = useState(false);
    
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/10 pb-4">
                 <div>
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/20 rounded-full border border-emerald-500/30">
                            <TeseIcon className="w-6 h-6"/>
                        </div>
                        AI კონსულტაცია
                    </h2>
                     <p className="text-gray-400 mt-1 text-sm ml-14">
                        {new Date(consultation.date).toLocaleString('ka-GE', { dateStyle: 'full', timeStyle: 'short' })}
                    </p>
                </div>
            </div>
            
            <Chat 
                chatHistory={consultation.chatHistory}
                onSendMessage={(message, image) => onSendMessage(consultation.id, message, image)}
                isLoading={isChatLoading}
                addToast={addToast}
                onOpenReport={() => setIsReportModalOpen(true)}
            />

            {isReportModalOpen && (
                <ReportModal
                    consultation={consultation}
                    onClose={() => setIsReportModalOpen(false)}
                    onEdit={onEdit}
                    addToast={addToast}
                />
            )}
            
            <div className="pt-4">
                 <FeedbackRating feedback={consultation.feedback} onRate={onRate} />
            </div>

            <div className="text-center pt-4 pb-20 md:pb-0">
                <button 
                    onClick={onBackToHistory} 
                    className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                    &larr; ისტორიაში დაბრუნება
                </button>
            </div>
        </div>
    );
};

export default AiResponse;
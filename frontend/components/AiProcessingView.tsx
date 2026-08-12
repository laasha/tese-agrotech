import React, { useState, useEffect } from 'react';
import { Leaf, CheckCircle2, Loader2 } from 'lucide-react';

const analysisSteps = [
    "ფოტოს ანალიზი მიმდინარეობს...",
    "სიმპტომების იდენტიფიცირება...",
    "რეგიონული ფაქტორების გათვალისწინება...",
    "სავარაუდო მიზეზების დადგენა...",
    "სამოქმედო გეგმის ფორმირება...",
    "რეკომენდაციების მომზადება..."
];

const AiProcessingView: React.FC = () => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);

    useEffect(() => {
        // Sequential reveal: increment every 800ms
        const interval = setInterval(() => {
            setCurrentStepIndex(prev => {
                if (prev < analysisSteps.length - 1) {
                    return prev + 1;
                }
                return prev;
            });
        }, 800);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 min-h-[400px]">
            {/* Premium Pulsing Leaf with Spinning Ring */}
            <div className="relative mb-8">
                {/* Spinning Ring */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border-4 border-transparent border-t-emerald-500 border-r-emerald-400 animate-spin" />
                </div>
                {/* Pulsing Leaf */}
                <div className="relative z-10 flex items-center justify-center w-32 h-32">
                    <Leaf className="w-20 h-20 text-emerald-500 animate-pulse drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">AI აანალიზებს თქვენს მონაცემებს...</h2>
            <p className="text-gray-400 mb-10">გთხოვთ, მოიცადოთ. ამას შეიძლება ერთ წუთამდე დრო დასჭირდეს.</p>

            {/* Sequential Checklist */}
            <div className="w-full max-w-md space-y-4">
                {analysisSteps.map((step, index) => {
                    const isCompleted = index < currentStepIndex;
                    const isActive = index === currentStepIndex;
                    const isPending = index > currentStepIndex;

                    return (
                        <div
                            key={index}
                            className={`flex items-center gap-4 transition-all duration-500 ${isPending ? 'opacity-30 translate-x-2' : 'opacity-100 translate-x-0'
                                }`}
                        >
                            {/* Icon */}
                            <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                                {isCompleted && (
                                    <CheckCircle2 className="w-7 h-7 text-emerald-500 animate-in fade-in duration-300" />
                                )}
                                {isActive && (
                                    <Loader2 className="w-7 h-7 text-white animate-spin" />
                                )}
                                {isPending && (
                                    <div className="w-3 h-3 rounded-full bg-gray-600" />
                                )}
                            </div>

                            {/* Text */}
                            <span className={`text-base font-medium transition-all duration-500 ${isCompleted ? 'text-emerald-400' :
                                    isActive ? 'text-white font-semibold' :
                                        'text-gray-500'
                                }`}>
                                {step}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AiProcessingView;
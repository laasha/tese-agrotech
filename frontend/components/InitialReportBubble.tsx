import React from 'react';
import type { AiAdvice, ToastContextType } from '../types';
import FlagIcon from './icons/FlagIcon';

interface InitialReportBubbleProps {
    advice: AiAdvice;
    shortText?: string;
    addToast: ToastContextType['addToast'];
    onOpenReport: () => void;
}

const InitialReportBubble: React.FC<InitialReportBubbleProps> = ({ advice, shortText, addToast, onOpenReport }) => {

    const handleFlag = () => {
        addToast("მადლობა! რჩევა მონიშნულია განსახილველად.", "info");
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-start">
                {shortText && <p className="text-sm font-bold whitespace-pre-wrap flex-grow">{shortText}</p>}
                <button onClick={handleFlag} className="ml-4 p-1.5 rounded-full text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 hover:text-gray-600 dark:hover:text-gray-200 transition-colors" title="ამ რჩევის მონიშვნა">
                    <FlagIcon className="w-4 h-4" />
                </button>
            </div>
            
            <button 
                onClick={onOpenReport}
                className="w-full text-center text-sm font-bold py-2 px-4 mt-2 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
            >
                სრული ანგარიშის ნახვა
            </button>
        </div>
    );
};

export default InitialReportBubble;
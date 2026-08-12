import React from 'react';
import XIcon from './icons/XIcon';

interface ImagePreviewModalProps {
    imageUrl: string;
    onClose: () => void;
}

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({ imageUrl, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in" 
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="image-preview-title"
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden relative" 
                onClick={e => e.stopPropagation()}
            >
                <div className="p-4 flex justify-between items-center">
                    <h3 id="image-preview-title" className="text-lg font-bold text-gray-900 dark:text-white">ფოტოს დათვალიერება</h3>
                     <button 
                        onClick={onClose} 
                        className="p-2 rounded-full text-gray-500 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
                        aria-label="დახურვა"
                    >
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="w-full bg-gray-900 flex justify-center">
                    <img src={imageUrl} alt="გადიდებული სურათი" className="max-h-[80vh] w-auto object-contain" />
                </div>
                 <div className="p-2 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700"></div>
            </div>
        </div>
    );
};

export default ImagePreviewModal;
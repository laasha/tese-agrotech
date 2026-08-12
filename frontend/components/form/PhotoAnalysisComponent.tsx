import React from 'react';
import { Wand2 } from 'lucide-react';
import type { PhotoAnalysisResult, FormStateData } from '../../types';

interface PhotoAnalysisComponentProps {
    analysisResult: PhotoAnalysisResult | null;
    selectedTags: string[];
    onTagToggle: (tag: string) => void;
    onApplyTags: () => void;
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
    onChangeStep: (step: number) => void;
}

const PhotoAnalysisComponent: React.FC<PhotoAnalysisComponentProps> = ({
    analysisResult,
    selectedTags,
    onTagToggle,
    onApplyTags,
    formData,
    onFormChange,
    onChangeStep
}) => {
    if (!analysisResult) return null;

    return (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4 animate-view-enter">
            <div className="flex items-center gap-2">
                <Wand2 className="w-6 h-6 text-green-500" />
                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">AI-ს სწრაფი ანალიზი</h3>
            </div>

            {analysisResult.suggested_crop && (
                <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        AI-ს ვარაუდით, ფოტოზე არის <strong className="text-green-700 dark:text-green-300">{analysisResult.suggested_crop}</strong>.
                    </p>
                    {formData.crop !== analysisResult.suggested_crop && (
                        <div className="flex items-center gap-2 mt-2">
                            <button type="button" onClick={() => onFormChange({ crop: analysisResult.suggested_crop })} className="px-3 py-1 text-xs font-semibold text-white bg-green-600 hover:bg-green-700 rounded-full">
                                დიახ, დადასტურება
                            </button>
                            <button type="button" onClick={() => onChangeStep(1)} className="px-3 py-1 text-xs font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-100 rounded-full dark:bg-gray-600 dark:text-gray-200 dark:border-gray-500 dark:hover:bg-gray-500">
                                არა, შევცვლი
                            </button>
                        </div>
                    )}
                </div>
            )}

            {analysisResult.observed_symptoms?.length > 0 && (
                <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">შემჩნეული სიმპტომები (დაამატეთ საჭირო):</p>
                    <div className="flex flex-wrap gap-2">
                        {analysisResult.observed_symptoms.map(tag => {
                            const isSelected = selectedTags.includes(tag);
                            return (
                                <button key={tag} type="button" onClick={() => onTagToggle(tag)} className={`px-3 py-1.5 text-sm font-medium rounded-full border transition-colors ${isSelected ? 'bg-green-600 border-green-600 text-white' : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}`}>
                                    {tag}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            <button type="button" onClick={onApplyTags} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white font-bold py-2.5 px-4 rounded-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-colors">
                შედეგების დამატება
            </button>
        </div>
    );
};

export default PhotoAnalysisComponent;

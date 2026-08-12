import React from 'react';
import type { FormStateData } from '../../types';
import SearchableSelect from '../SearchableSelect';
import { SYMPTOM_ONSET_OPTIONS, AFFECTED_AREA_OPTIONS } from '../../constants';

interface StepDetailsProps {
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
}

const StepDetails: React.FC<StepDetailsProps> = ({ formData, onFormChange }) => {
    return (
        <div className="space-y-6">
            <div>
                <label htmlFor="customProblem" className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <span>აღწერეთ პრობლემა (სურვილისამებრ)</span>
                </label>
                <textarea id="customProblem" rows={3} value={formData.customProblem} onChange={(e) => onFormChange({ customProblem: e.target.value })} placeholder="მაგ: ფოთლები ყვითლდება და ეხვევა, ღეროზე ჩნდება შავი ლაქები..." className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-white/30" />
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">დამატებითი დეტალები (სურვილისამებრ)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">სიმპტომების გამოვლენის დრო</label>
                        <SearchableSelect options={SYMPTOM_ONSET_OPTIONS} value={formData.symptomOnset || ''} onChange={(value) => onFormChange({ symptomOnset: value })} placeholder="აირჩიეთ პერიოდი..." />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1 block">დაზიანების არეალი</label>
                        <SearchableSelect options={AFFECTED_AREA_OPTIONS} value={formData.affectedArea || ''} onChange={(value) => onFormChange({ affectedArea: value })} placeholder="აირჩიეთ არეალი..." />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StepDetails;

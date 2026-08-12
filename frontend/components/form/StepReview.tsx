import React from 'react';
import { Sparkles, MapPin, Camera } from 'lucide-react';
import type { FormStateData } from '../../types';

interface StepReviewProps {
    formData: FormStateData;
    privacyConsent: boolean;
    setPrivacyConsent: (consent: boolean) => void;
}

const StepReview: React.FC<StepReviewProps> = ({ formData, privacyConsent, setPrivacyConsent }) => {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">გადაამოწმეთ მონაცემები</h3>
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4">
                <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-gray-500" />
                    <p><span className="font-semibold">მცენარე:</span> {formData.crop || 'არ არის მითითებული'}</p>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-500" />
                    <p><span className="font-semibold">ლოკაცია:</span> {formData.location || 'არ არის მითითებული'}</p>
                </div>
                {formData.imagePreview && (
                    <div className="flex items-start gap-3">
                        <Camera className="w-5 h-5 text-gray-500 mt-1" />
                        <div>
                            <p className="font-semibold">ატვირთული ფოტო:</p>
                            <img src={formData.imagePreview} alt="Preview" className="mt-1 rounded-lg max-h-40" />
                        </div>
                    </div>
                )}
                {formData.customProblem && <p><span className="font-semibold">აღწერა:</span> {formData.customProblem}</p>}
                {formData.symptomOnset && <p><span className="font-semibold">გამოვლენის დრო:</span> {formData.symptomOnset}</p>}
                {formData.affectedArea && <p><span className="font-semibold">არეალი:</span> {formData.affectedArea}</p>}
            </div>

            {/* Privacy Consent Checkbox */}
            <div className="flex items-start gap-3 mt-6 p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                <input
                    type="checkbox"
                    id="privacyConsent"
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="w-5 h-5 rounded border-white/20 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-gray-900 bg-black/20 mt-0.5 cursor-pointer"
                    required
                />
                <label htmlFor="privacyConsent" className="text-sm text-gray-300 cursor-pointer">
                    ვეთანხმები <a href="#" onClick={(e) => { e.preventDefault(); window.alert("კონფიდენციალურობის პოლიტიკა: თქვენი ატვირთული ფოტოებიდან ავტომატურად იშლება GPS კოორდინატები და ნებისმიერი სხვა მეტამონაცემები."); }} className="text-emerald-400 underline hover:text-emerald-300">გამოყენების წესებს და კონფიდენციალურობის პოლიტიკას</a>.
                </label>
            </div>
        </div>
    );
};

export default StepReview;

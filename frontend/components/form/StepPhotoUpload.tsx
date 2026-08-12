import React from 'react';
import { Camera } from 'lucide-react';
import type { FormStateData, ImageFile, PhotoAnalysisResult } from '../../types';
import FileUploader from '../FileUploader';
import CameraCapture from '../CameraCapture';
import PhotoAnalysisComponent from './PhotoAnalysisComponent';

interface StepPhotoUploadProps {
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
    errors: { photo?: string };
    isCameraOpen: boolean;
    setIsCameraOpen: (open: boolean) => void;
    isAnalyzing: boolean;
    processImageFile: (file: File) => void;
    removeImage: () => void;
    handleCameraCapture: (image: ImageFile & { preview: string }) => void;
    analysisResult: PhotoAnalysisResult | null;
    selectedTags: string[];
    handleTagToggle: (tag: string) => void;
    handleApplyTags: () => void;
    onChangeStep: (step: number) => void;
}

const StepPhotoUpload: React.FC<StepPhotoUploadProps> = ({
    formData,
    onFormChange,
    errors,
    isCameraOpen,
    setIsCameraOpen,
    isAnalyzing,
    processImageFile,
    removeImage,
    handleCameraCapture,
    analysisResult,
    selectedTags,
    handleTagToggle,
    handleApplyTags,
    onChangeStep
}) => {
    return (
        <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <span>ატვირთეთ ფოტო (რეკომენდებული)</span>
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1">
                    <FileUploader onFileSelect={processImageFile} imagePreview={formData.imagePreview} onRemoveImage={removeImage} />
                </div>
                <button type="button" onClick={() => setIsCameraOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 h-28 sm:h-auto sm:w-28 p-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-gray-500 dark:text-gray-400 hover:border-green-500 hover:text-green-600 dark:hover:border-green-500 dark:hover:text-green-400 transition-colors flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500">
                    <Camera className="w-8 h-8" />
                    <span className="text-xs font-semibold">კამერა</span>
                </button>
            </div>
            {errors.photo && <p className="mt-1 text-xs text-red-600">{errors.photo}</p>}
            {isCameraOpen && <CameraCapture onCapture={handleCameraCapture} onClose={() => setIsCameraOpen(false)} />}

            {isAnalyzing && (
                <div className="flex items-center justify-center gap-3 p-4 text-gray-600 dark:text-gray-400">
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>AI აანალიზებს ფოტოს...</span>
                </div>
            )}

            <PhotoAnalysisComponent
                analysisResult={analysisResult}
                selectedTags={selectedTags}
                onTagToggle={handleTagToggle}
                onApplyTags={handleApplyTags}
                formData={formData}
                onFormChange={onFormChange}
                onChangeStep={onChangeStep}
            />
        </div>
    );
};

export default StepPhotoUpload;

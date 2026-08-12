import React, { useState, useRef, useEffect, useCallback } from 'react';
import imageCompression from 'browser-image-compression';
import type { FormStateData, ImageFile, WeatherData, PhotoAnalysisResult } from './types';
import { Wand2 } from 'lucide-react';
import { getRegionFromCoordinates, getProactiveAlerts, getPhotoAnalysis } from './services/geminiService';
import { getWeatherByLocation, getWeatherByCoords } from './services/weatherService';
import { useToast } from './components/ToastManager';

import WizardProgress from './components/form/WizardProgress';
import StepPlantLocation from './components/form/StepPlantLocation';
import StepPhotoUpload from './components/form/StepPhotoUpload';
import StepDetails from './components/form/StepDetails';
import StepReview from './components/form/StepReview';

interface ConsultationFormProps {
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
    onSubmit: () => void;
    onClearForm: () => void;
}

const steps = [
    { name: 'მცენარე და ლოკაცია', id: 1 },
    { name: 'ფოტოს ატვირთვა', id: 2 },
    { name: 'დეტალები', id: 3 },
    { name: 'გადამოწმება', id: 4 },
];

const ConsultationForm: React.FC<ConsultationFormProps> = ({
    formData,
    onFormChange,
    onSubmit,
    onClearForm
}) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [animationClass, setAnimationClass] = useState('animate-view-enter');

    const [errors, setErrors] = useState<{ crop?: string; photo?: string; location?: string }>({});
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
    const [isLocating, setIsLocating] = useState<boolean>(false);
    const { addToast } = useToast();

    const [locationTab, setLocationTab] = useState<'list' | 'map'>('list');

    // Weather state
    const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);
    const [weatherError, setWeatherError] = useState<string | null>(null);

    // Proactive alert state
    const [alert, setAlert] = useState<string | null>(null);
    const [isAlertLoading, setIsAlertLoading] = useState<boolean>(false);

    // Photo analysis state
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [analysisResult, setAnalysisResult] = useState<PhotoAnalysisResult | null>(null);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [privacyConsent, setPrivacyConsent] = useState<boolean>(false);

    const fetchWeatherData = useCallback(async (location: string | { lat: number, lon: number }) => {
        setIsWeatherLoading(true);
        setWeatherError(null);
        onFormChange({ weatherData: null });
        setAlert(null); // Clear previous alerts

        try {
            let weatherData: WeatherData | null;
            if (typeof location === 'string') {
                weatherData = await getWeatherByLocation(location);
            } else {
                weatherData = await getWeatherByCoords(location.lat, location.lon);
            }
            onFormChange({ weatherData });
        } catch (error) {
            console.error(error);
            const errorMessage = error instanceof Error ? error.message : "ამინდის მონაცებების მიღება ვერ მოხერხდა.";
            setWeatherError(errorMessage);
        } finally {
            setIsWeatherLoading(false);
        }
    }, [onFormChange]);

    useEffect(() => {
        if (formData.location && !["სათბური", "ოთახის პირობები"].includes(formData.location)) {
            fetchWeatherData(formData.location);
        } else {
            onFormChange({ weatherData: null }); // Clear weather if location is indoor
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formData.location]); // Removed fetchWeatherData and onFormChange from deps to avoid re-renders

    useEffect(() => {
        const fetchAlert = async () => {
            if (formData.crop && formData.weatherData?.forecast) {
                setIsAlertLoading(true);
                setAlert(null);
                try {
                    const proactiveAlert = await getProactiveAlerts(formData.crop, formData.weatherData.forecast);
                    setAlert(proactiveAlert);
                } catch (error) {
                    console.error("Failed to get proactive alert:", error);
                } finally {
                    setIsAlertLoading(false);
                }
            }
        };

        const timer = setTimeout(fetchAlert, 500);
        return () => clearTimeout(timer);

    }, [formData.crop, formData.weatherData]);

    const changeStep = (newStep: number) => {
        setAnimationClass('animate-view-exit');
        setTimeout(() => {
            setCurrentStep(newStep);
            setAnimationClass('animate-view-enter');
        }, 200);
    };

    const nextStep = () => {
        if (validateStep()) {
            changeStep(currentStep + 1);
        }
    };
    const prevStep = () => changeStep(currentStep - 1);

    const validateStep = (): boolean => {
        if (currentStep === 1) {
            const newErrors: { crop?: string; location?: string; } = {};
            if (!formData.crop) newErrors.crop = 'აირჩიეთ მცენარე.';
            if (!formData.location) newErrors.location = 'აირჩიეთ ლოკაცია ან გარემო.';
            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
        }
        return true;
    };

    const handlePhotoAnalysis = async (image: ImageFile) => {
        setIsAnalyzing(true);
        setAnalysisResult(null);
        try {
            const result = await getPhotoAnalysis(image);
            setAnalysisResult(result);
            setSelectedTags(result.observed_symptoms || []);
        } catch (error) {
            console.error(error);
            addToast("ფოტოს ანალიზისას მოხდა შეცდომა.", 'error');
            setAnalysisResult(null);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const stripExif = (dataUrl: string): Promise<string> => {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0);
                    resolve(canvas.toDataURL('image/jpeg', 0.85));
                } else {
                    resolve(dataUrl);
                }
            };
            img.onerror = () => resolve(dataUrl);
            img.src = dataUrl;
        });
    };

    const processImageFile = async (file: File) => {
        if (file.size > 10 * 1024 * 1024) { // Increased limit for raw file
            setErrors(prev => ({ ...prev, photo: 'ფოტოს ზომა ძალიან დიდია.' }));
            return;
        }
        try {
            const options = {
                maxSizeMB: 0.5,
                maxWidthOrHeight: 1024,
                useWebWorker: true,
            };
            const compressedFile = await imageCompression(file, options);

            const reader = new FileReader();
            reader.onloadend = async () => {
                // Strip EXIF metadata completely using canvas
                const cleanDataUrl = await stripExif(reader.result as string);
                const base64String = cleanDataUrl.split(',')[1];
                const imageFile: ImageFile = { base64: base64String, mimeType: 'image/jpeg' };
                onFormChange({
                    imageFile: imageFile,
                    imagePreview: cleanDataUrl
                });
                setErrors(prev => {
                    const newErrors = { ...prev };
                    delete newErrors.photo;
                    return newErrors;
                });
                handlePhotoAnalysis(imageFile);
            };
            reader.readAsDataURL(compressedFile);
        } catch (error) {
            console.error(error);
            setErrors(prev => ({ ...prev, photo: 'ფოტოს დამუშავება ვერ მოხერხდა.' }));
        }
    };

    const handleCameraCapture = (image: ImageFile & { preview: string }) => {
        const imageFile: ImageFile = { base64: image.base64, mimeType: image.mimeType };
        onFormChange({
            imageFile: imageFile,
            imagePreview: image.preview,
        });
        setIsCameraOpen(false);
        handlePhotoAnalysis(imageFile);
    };

    const removeImage = () => {
        onFormChange({ imageFile: null, imagePreview: null });
        setAnalysisResult(null);
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!validateStep()) return;
        if (!privacyConsent) {
            addToast('გთხოვთ დაეთანხმოთ წესებს და კონფიდენციალურობის პოლიტიკას.', 'error');
            return;
        }
        setIsSubmitting(true);
        await onSubmit();
        setIsSubmitting(false);
    };

    const handleGetLocation = async () => {
        setIsLocating(true);
        setErrors(prev => ({ ...prev, location: undefined }));

        if (!navigator.geolocation) {
            addToast("თქვენს ბრაუზერს არ აქვს გეოლოკაციის მხარდაჭერა.", 'error');
            setIsLocating(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const region = await getRegionFromCoordinates(latitude, longitude);
                    onFormChange({ location: region });
                    addToast(`ლოკაცია განისაზღვრა: ${region}`, 'success');
                } catch (err) {
                    console.error(err);
                    addToast("რეგიონის განსაზღვრა ვერ მოხერხდა. გთხოვთ, აირჩიოთ ხელით.", 'error');
                } finally {
                    setIsLocating(false);
                }
            },
            (error) => {
                console.error("Geolocation error:", error.message);
                addToast("ლოკაციის მიღებისას მოხდა შეცდომა.", 'error');
                setIsLocating(false);
            }
        );
    };

    const handleClearForm = () => {
        onClearForm();
        setAnalysisResult(null);
        setSelectedTags([]);
        setCurrentStep(1);
    };

    const handleTagToggle = (tag: string) => {
        setSelectedTags(prev =>
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const handleApplyTags = () => {
        const existingProblem = formData.customProblem || '';
        const newTags = selectedTags.filter(tag => !existingProblem.includes(tag)).join(', ');
        if (newTags) {
            onFormChange({ customProblem: [existingProblem, newTags].filter(Boolean).join(', ').trim() });
        }
        setAnalysisResult(null);
        addToast("AI-ს შემოთავაზებები დაემატა.", "success");
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <StepPlantLocation
                        formData={formData}
                        onFormChange={onFormChange}
                        errors={errors}
                        locationTab={locationTab}
                        setLocationTab={setLocationTab}
                        isLocating={isLocating}
                        handleGetLocation={handleGetLocation}
                        isWeatherLoading={isWeatherLoading}
                        weatherError={weatherError}
                        alert={alert}
                        isAlertLoading={isAlertLoading}
                    />
                );
            case 2:
                return (
                    <StepPhotoUpload
                        formData={formData}
                        onFormChange={onFormChange}
                        errors={errors}
                        isCameraOpen={isCameraOpen}
                        setIsCameraOpen={setIsCameraOpen}
                        isAnalyzing={isAnalyzing}
                        processImageFile={processImageFile}
                        removeImage={removeImage}
                        handleCameraCapture={handleCameraCapture}
                        analysisResult={analysisResult}
                        selectedTags={selectedTags}
                        handleTagToggle={handleTagToggle}
                        handleApplyTags={handleApplyTags}
                        onChangeStep={changeStep}
                    />
                );
            case 3:
                return (
                    <StepDetails
                        formData={formData}
                        onFormChange={onFormChange}
                    />
                );
            case 4:
                return (
                    <StepReview
                        formData={formData}
                        privacyConsent={privacyConsent}
                        setPrivacyConsent={setPrivacyConsent}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <form onSubmit={handleSubmit} id="consultation-form" className="space-y-12 transition-all duration-500 ease-in-out" noValidate>
            <WizardProgress currentStep={currentStep} steps={steps} />

            <div className="mt-8 min-h-[300px]">
                <div key={currentStep} className={animationClass}>
                    {renderStepContent()}
                </div>
            </div>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
                <div className="flex items-center gap-4">
                    {currentStep > 1 && (
                        <button type="button" onClick={prevStep} className="w-full text-center font-bold py-3 px-6 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors backdrop-blur-sm">
                            უკან
                        </button>
                    )}
                    {currentStep < steps.length ? (
                        <button type="button" onClick={nextStep} disabled={isAnalyzing || !!analysisResult || (currentStep === 1 && (!formData.crop || !formData.location))} className="w-full text-center bg-gradient-to-r from-emerald-600 to-teal-600 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white font-bold py-3 px-6 rounded-xl hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                            შემდეგი
                        </button>
                    ) : (
                        <button type="submit" disabled={isSubmitting || !privacyConsent} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 shadow-[0_0_20px_rgba(16,185,129,0.4)] text-white font-bold py-3 px-6 rounded-xl text-lg hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-wait disabled:scale-100 flex items-center justify-center gap-2">
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                    ანალიზი მზადდება...
                                </>
                            ) : (
                                <>
                                    <Wand2 className="w-6 h-6" />
                                    AI ანალიზის დაწყება
                                </>
                            )}
                        </button>
                    )}
                </div>
                <button type="button" onClick={handleClearForm} className="w-full text-sm font-semibold text-gray-600 hover:text-red-700 dark:text-gray-300 dark:hover:text-red-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500 dark:focus-visible:ring-offset-gray-800 rounded-md">
                    ფორმის გასუფთავება
                </button>
            </div>
        </form>
    );
};

export default ConsultationForm;

import React, { useState, useCallback, useEffect } from 'react';
import type { FormStateData, ImageFile, WeatherData, PhotoAnalysisResult } from '../types';
import { LOCATIONS, SYMPTOM_ONSET_OPTIONS, AFFECTED_AREA_OPTIONS, SOIL_TYPES } from '../constants';
import {
    Wand2,
    Camera,
    UploadCloud,
    Crosshair,
    List,
    Map,
    Sparkles,
    MapPin,
    Leaf,
    ClipboardList,
    CheckCircle2
} from 'lucide-react';
import CameraCapture from './CameraCapture';
import SearchableSelect from './SearchableSelect';
import FileUploader from './FileUploader';
import { getRegionFromCoordinates, getProactiveAlerts, getPhotoAnalysis } from '../services/geminiService';
import { getWeatherByLocation, getWeatherByCoords } from '../services/weatherService';
import { useToast } from './ToastManager';
import WeatherDisplay from './weather/WeatherDisplay';
import WeatherAlert from './weather/WeatherAlert';
import PlantSelector from './PlantSelector';
import RealMap from './map/RealMap';

interface ConsultationFormProps {
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
    onSubmit: () => void;
    onClearForm: () => void;
    addNotification?: (message: string) => void;
}

const steps = [
    { name: 'მცენარე', id: 1, icon: Leaf },
    { name: 'ფოტო', id: 2, icon: Camera },
    { name: 'დეტალები', id: 3, icon: ClipboardList },
    { name: 'გადამოწმება', id: 4, icon: CheckCircle2 },
];

const WizardProgress: React.FC<{ currentStep: number }> = ({ currentStep }) => (
    <nav aria-label="Progress" className="w-full mb-8">
        <ol role="list" className="flex items-center justify-between w-full relative">
            {/* Connecting Line Background */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -z-10 -translate-y-1/2 rounded-full" />

            {/* Active Line Progress */}
            <div
                className="absolute top-1/2 left-0 h-[2px] bg-gradient-to-r from-emerald-500/50 to-emerald-400 -z-10 -translate-y-1/2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((step, index) => {
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;

                return (
                    <div key={step.id} className="flex flex-col items-center gap-2 group cursor-default">
                        <div className={`
                            w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 z-10
                            ${isCompleted || isCurrent
                                ? 'bg-gray-900 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                                : 'bg-gray-900 border-gray-700 text-gray-600'}
                            ${isCurrent ? 'scale-125 ring-2 ring-emerald-500/20 ring-offset-2 ring-offset-gray-900' : ''}
                        `}>
                            <step.icon className="w-5 h-5" />
                        </div>
                        <span className={`
                            absolute -bottom-8 text-xs font-medium whitespace-nowrap transition-colors duration-300
                            ${isCurrent ? 'text-emerald-400' : 'text-gray-500'}
                        `}>
                            {step.name}
                        </span>
                    </div>
                );
            })}
        </ol>
    </nav>
);

type LocationTab = 'list' | 'map';

const ConsultationForm: React.FC<ConsultationFormProps> = ({
    formData,
    onFormChange,
    onSubmit,
    onClearForm,
    addNotification
}) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [animationClass, setAnimationClass] = useState('animate-view-enter');

    const [errors, setErrors] = useState<{ crop?: string; photo?: string; location?: string }>({});
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
    const [isLocating, setIsLocating] = useState<boolean>(false);
    const [locationButtonClass, setLocationButtonClass] = useState('');
    const { addToast } = useToast();

    const [locationTab, setLocationTab] = useState<LocationTab>('list');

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


    const fetchWeatherData = useCallback(async (location: string | { lat: number, lon: number }) => {
        setIsWeatherLoading(true);
        setWeatherError(null);
        onFormChange({ weatherData: null });
        setAlert(null);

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
            const errorMessage = error instanceof Error ? error.message : "ამინდის მონაცემების მიღება ვერ მოხერხდა.";
            setWeatherError(errorMessage);
        } finally {
            setIsWeatherLoading(false);
        }
    }, [onFormChange]);

    React.useEffect(() => {
        if (formData.location && !["სათბური", "ოთახის პირობები"].includes(formData.location)) {
            const timer = setTimeout(() => fetchWeatherData(formData.location), 300);
            return () => clearTimeout(timer);
        } else {
            onFormChange({ weatherData: null });
        }
    }, [formData.location, fetchWeatherData, onFormChange]);

    React.useEffect(() => {
        const fetchAlert = async () => {
            if (formData.crop && formData.weatherData?.forecast) {
                setIsAlertLoading(true);
                setAlert(null);
                try {
                    const proactiveAlert = await getProactiveAlerts(formData.crop, formData.weatherData.forecast);
                    setAlert(proactiveAlert);
                    if (proactiveAlert && addNotification) {
                        addNotification(proactiveAlert);
                    }
                } catch (error) {
                    console.error("Failed to get proactive alert:", error);
                } finally {
                    setIsAlertLoading(false);
                }
            }
        };

        const timer = setTimeout(fetchAlert, 500);
        return () => clearTimeout(timer);

    }, [formData.crop, formData.weatherData, addNotification]);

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
            if (Object.keys(newErrors).length > 0) {
                addToast('გთხოვთ აირჩიოთ მცენარე და ლოკაცია გაგრძელებამდე.', 'error');
            }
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


    const processImageFile = (file: File) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                
                const MAX_WIDTH = 1024;
                const MAX_HEIGHT = 1024;
                
                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height = Math.round((height * MAX_WIDTH) / width);
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width = Math.round((width * MAX_HEIGHT) / height);
                        height = MAX_HEIGHT;
                    }
                }
                
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.drawImage(img, 0, 0, width, height);
                    const mimeType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
                    const compressedDataUrl = canvas.toDataURL(mimeType, 0.75);
                    const base64String = compressedDataUrl.split(',')[1];
                    
                    const imageFile: ImageFile = { base64: base64String, mimeType };
                    onFormChange({
                        imageFile: imageFile,
                        imagePreview: compressedDataUrl
                    });
                    setErrors(prev => {
                        const newErrors = { ...prev };
                        delete newErrors.photo;
                        return newErrors;
                    });
                    handlePhotoAnalysis(imageFile);
                }
            };
            img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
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
        setIsSubmitting(true);
        await onSubmit();
        setIsSubmitting(false);
    };

    const handleGetLocation = async () => {
        setIsLocating(true);
        setLocationButtonClass('animate-bounce-once');
        setTimeout(() => setLocationButtonClass(''), 500);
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
    }

    const PhotoAnalysisComponent = () => {
        if (!analysisResult) return null;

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

        return (
            <div className="mt-4 p-4 bg-emerald-900/20 rounded-xl border border-emerald-500/30 space-y-4 animate-view-enter backdrop-blur-sm">
                <div className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-sm font-bold text-emerald-100 uppercase tracking-wide">AI-ს სწრაფი ანალიზი</h3>
                </div>

                {analysisResult.suggested_crop && (
                    <div>
                        <p className="text-sm text-emerald-100/80">
                            AI-ს ვარაუდით, ფოტოზე არის <strong className="text-emerald-400">{analysisResult.suggested_crop}</strong>.
                        </p>
                        {formData.crop !== analysisResult.suggested_crop && (
                            <div className="flex items-center gap-2 mt-3">
                                <button type="button" onClick={() => onFormChange({ crop: analysisResult.suggested_crop })} className="px-3 py-1.5 text-xs font-bold text-black bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors">
                                    დიახ, დადასტურება
                                </button>
                                <button type="button" onClick={() => changeStep(1)} className="px-3 py-1.5 text-xs font-bold text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg transition-colors">
                                    არა, შევცვლი
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {analysisResult.observed_symptoms?.length > 0 && (
                    <div>
                        <p className="text-xs font-bold text-gray-400 uppercase mb-2">შემჩნეული სიმპტომები:</p>
                        <div className="flex flex-wrap gap-2">
                            {analysisResult.observed_symptoms.map(tag => {
                                const isSelected = selectedTags.includes(tag);
                                return (
                                    <button key={tag} type="button" onClick={() => handleTagToggle(tag)} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${isSelected ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-black/20 border-gray-700 text-gray-400 hover:bg-white/5'}`}>
                                        {tag}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                <button type="button" onClick={handleApplyTags} className="w-full bg-emerald-600/80 text-white font-bold text-sm py-3 px-4 rounded-xl hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/20">
                    შედეგების დამატება
                </button>
            </div>
        );
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-6">
                        <div>
                            <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                <span className="text-emerald-500">*</span>
                                <span>აირჩიეთ მცენარე</span>
                            </label>
                            <PlantSelector
                                value={formData.crop}
                                onChange={(value) => onFormChange({ crop: value })}
                                error={!!errors.crop}
                            />
                            {errors.crop && <p className="mt-1 text-xs text-red-400 font-medium">{errors.crop}</p>}
                        </div>

                        <div>
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                                <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <span className="text-emerald-500">*</span>
                                    <span>ლოკაცია ან გარემო</span>
                                </label>
                                <div className="p-1 bg-black/30 rounded-lg flex items-center space-x-1 self-start sm:self-center border border-white/5">
                                    {(['list', 'map'] as LocationTab[]).map(tab => (
                                        <button key={tab} type="button" onClick={() => setLocationTab(tab)}
                                            className={`px-3 py-1 text-xs font-bold rounded-md flex items-center gap-1.5 transition-all duration-300 ${locationTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}>
                                            {tab === 'list' ? <List className="w-3.5 h-3.5" /> : <Map className="w-3.5 h-3.5" />}
                                            <span>{tab === 'list' ? 'სია' : 'რუკა'}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                {locationTab === 'list' ? (
                                    <div className="relative flex items-center gap-2">
                                        <div className="flex-grow">
                                            <SearchableSelect options={LOCATIONS} value={formData.location} onChange={(value) => onFormChange({ location: value })} placeholder="ლოკაციის ძებნა..." error={!!errors.location} />
                                        </div>
                                        <button type="button" onClick={handleGetLocation} disabled={isLocating} className={`flex-shrink-0 h-[50px] w-[50px] flex items-center justify-center rounded-xl bg-black/20 border border-white/10 hover:border-emerald-500/50 hover:text-emerald-400 text-gray-400 transition-all duration-300 ${locationButtonClass}`} aria-label="ლოკაციის ავტომატური განსაზღვრა">
                                            {isLocating ? <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : <Crosshair className="w-5 h-5" />}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="p-2 bg-black/20 rounded-xl border border-white/10">
                                        <RealMap />
                                    </div>
                                )}
                            </div>
                            {errors.location && <div className="mt-1 text-xs text-red-400 font-medium">{errors.location}</div>}
                        </div>

                        <WeatherDisplay weatherData={formData.weatherData} isLoading={isWeatherLoading} error={weatherError} />
                        <WeatherAlert alertText={alert} isLoading={isAlertLoading} />
                    </div>
                );
            case 2:
                return (
                    <div className="space-y-4">
                        <label className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                            <span>ატვირთეთ ფოტო (რეკომენდებული)</span>
                        </label>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="flex-1">
                                <FileUploader onFileSelect={processImageFile} imagePreview={formData.imagePreview} onRemoveImage={removeImage} />
                            </div>
                            <button type="button" onClick={() => setIsCameraOpen(true)} className="flex-1 sm:flex-none flex items-center justify-center gap-2 h-32 sm:h-auto sm:w-32 p-2 border border-dashed border-gray-700 bg-black/20 rounded-xl text-gray-500 hover:border-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/5 transition-all duration-300 flex-col group">
                                <div className="p-3 rounded-full bg-gray-800 group-hover:bg-emerald-500/20 transition-colors">
                                    <Camera className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-semibold">კამერა</span>
                            </button>
                        </div>
                        {errors.photo && <p className="mt-1 text-xs text-red-400 font-medium">{errors.photo}</p>}
                        {isCameraOpen && <CameraCapture onCapture={handleCameraCapture} onClose={() => setIsCameraOpen(false)} />}

                        {isAnalyzing && (
                            <div className="flex items-center justify-center gap-3 p-4 text-emerald-300 bg-emerald-900/10 rounded-xl border border-emerald-500/10">
                                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                <span className="text-sm font-medium">AI აანალიზებს ფოტოს...</span>
                            </div>
                        )}

                        <PhotoAnalysisComponent />
                    </div>
                );
            case 3:
                return (
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="customProblem" className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                <span>აღწერეთ პრობლემა</span>
                            </label>
                            <textarea
                                id="customProblem"
                                rows={3}
                                value={formData.customProblem}
                                onChange={(e) => onFormChange({ customProblem: e.target.value })}
                                placeholder="მაგ: ფოთლები ყვითლდება და ეხვევა..."
                                className="w-full bg-black/20 border border-white/10 text-emerald-50 placeholder-gray-500 rounded-xl py-3 px-4 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 hover:bg-black/30 transition-all duration-300"
                            />
                        </div>
                        <div className="p-5 bg-white/5 rounded-xl border border-white/10 space-y-4">
                            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider border-b border-white/10 pb-2">დამატებითი დეტალები</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-medium text-gray-500 mb-1.5 block">სიმპტომების გამოვლენის დრო</label>
                                    <SearchableSelect options={SYMPTOM_ONSET_OPTIONS} value={formData.symptomOnset || ''} onChange={(value) => onFormChange({ symptomOnset: value })} placeholder="აირჩიეთ პერიოდი..." />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-500 mb-1.5 block">დაზიანების არეალი</label>
                                    <SearchableSelect options={AFFECTED_AREA_OPTIONS} value={formData.affectedArea || ''} onChange={(value) => onFormChange({ affectedArea: value })} placeholder="აირჩიეთ არეალი..." />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-500 mb-1.5 block">ნიადაგის ტიპი</label>
                                    <SearchableSelect options={SOIL_TYPES} value={formData.soilType || ''} onChange={(value) => onFormChange({ soilType: value })} placeholder="აირჩიეთ ნიადაგის ტიპი..." />
                                </div>
                                <div>
                                    <label htmlFor="previousCrop" className="text-xs font-medium text-gray-500 mb-1.5 block">წინა მოსავალი</label>
                                    <input
                                        id="previousCrop"
                                        type="text"
                                        value={formData.previousCrop}
                                        onChange={(e) => onFormChange({ previousCrop: e.target.value })}
                                        placeholder="მაგ: სიმინდი..."
                                        className="w-full bg-black/20 border border-white/10 text-emerald-50 placeholder-gray-500 rounded-xl py-3 px-4 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 hover:bg-black/30 transition-all duration-300 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-white">გადაამოწმეთ მონაცემები</h3>
                        <div className="p-6 bg-black/20 rounded-2xl border border-white/10 space-y-4 backdrop-blur-sm">
                            <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                                <div className="p-2.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20"><Sparkles className="w-5 h-5 text-emerald-400" /></div>
                                <div>
                                    <span className="font-bold text-gray-400 text-[10px] uppercase tracking-wider block mb-0.5">მცენარე</span>
                                    <p className="text-gray-100 font-medium">{formData.crop || 'არ არის მითითებული'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-3 bg-white/5 rounded-xl">
                                <div className="p-2.5 bg-blue-500/10 rounded-lg border border-blue-500/20"><MapPin className="w-5 h-5 text-blue-400" /></div>
                                <div>
                                    <span className="font-bold text-gray-400 text-[10px] uppercase tracking-wider block mb-0.5">ლოკაცია</span>
                                    <p className="text-gray-100 font-medium">{formData.location || 'არ არის მითითებული'}</p>
                                </div>
                            </div>
                            {formData.imagePreview && (
                                <div className="flex items-start gap-4 p-3 bg-white/5 rounded-xl">
                                    <div className="p-2.5 bg-purple-500/10 rounded-lg border border-purple-500/20"><Camera className="w-5 h-5 text-purple-400" /></div>
                                    <div className="flex-grow">
                                        <span className="font-bold text-gray-400 text-[10px] uppercase tracking-wider block mb-2">ფოტო</span>
                                        <img src={formData.imagePreview} alt="Preview" className="h-32 rounded-lg border border-gray-700 object-cover w-full max-w-xs" />
                                    </div>
                                </div>
                            )}
                            {formData.customProblem && (
                                <div className="p-4 border-l-2 border-gray-600 bg-white/5 rounded-r-xl italic text-gray-300 text-sm">
                                    "{formData.customProblem}"
                                </div>
                            )}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    }

    return (
        <form onSubmit={handleSubmit} id="consultation-form" className="flex flex-col h-[580px]" noValidate>
            {/* Fixed Header */}
            <div className="flex-shrink-0 mb-4 px-1">
                <WizardProgress currentStep={currentStep} />
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto min-h-0 px-2 py-2 custom-scrollbar space-y-4">
                <div key={currentStep} className={animationClass}>
                    {renderStepContent()}
                </div>
            </div>

            {/* Fixed Footer */}
            <div className="flex-shrink-0 pt-4 mt-2 border-t border-white/10 bg-transparent z-10">
                <div className="flex items-center gap-4">
                    {currentStep > 1 && (
                        <button type="button" onClick={prevStep} className="flex-1 text-center font-bold py-3.5 px-6 rounded-xl bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:text-white transition-all">
                            უკან
                        </button>
                    )}

                    {currentStep < steps.length ? (
                        <button
                            type="button"
                            onClick={nextStep}
                            disabled={isAnalyzing || (currentStep === 1 && (!formData.crop || !formData.location))}
                            className="flex-[2] bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0"
                        >
                            შემდეგი
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-[2] bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:shadow-[0_0_35px_rgba(16,185,129,0.7)] transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-wait disabled:translate-y-0 flex items-center justify-center gap-3"
                        >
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

                <button type="button" onClick={handleClearForm} className="w-full text-xs font-medium text-gray-600 hover:text-red-400 transition-colors mt-3">
                    ფორმის გასუფთავება
                </button>
            </div>
        </form>
    );
};

export default ConsultationForm;
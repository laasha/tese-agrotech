import React from 'react';
import type { Consultation, FormStateData, Feedback, ImageFile, UserProfile, AlertNotification, ChatMessage, ChatMessagePart, LiveAnalysisResult } from './types';
import { getAgronomyAdvice, continueChat } from './services/geminiService';
import Header from './components/Header';
import ConsultationForm from './components/ConsultationForm';
import AiResponse from './components/AiResponse';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import ConsultationHistory from './components/ConsultationHistory';
import AiProcessingView from './components/AiProcessingView';
import OnboardingWizard from './components/OnboardingWizard';
import AppNav from './components/AppNav';
import { useToast } from './components/ToastManager';
import { BADGE_DEFINITIONS, LEVEL_UP_XP_BASE, PLANT_CATEGORIES, STORAGE_KEYS, XP_AMOUNTS } from './constants';
import Modal from './components/Modal';
import PaymentForm from './components/PaymentForm';
import GlassCard from './components/ui/GlassCard';
import AuthModal from './components/AuthModal';
import { getMe } from './services/authService';
import { getHistory, deleteConsultation, submitFeedback } from './services/historyService';
import { getDbItem, setDbItem, removeDbItem } from './services/db';

const EducationalCenter = React.lazy(() => import('./components/EducationalCenter'));
const LiveDiagnosis = React.lazy(() => import('./components/LiveDiagnosis'));
const Profile = React.lazy(() => import('./components/Profile'));
const Calendar = React.lazy(() => import('./components/Calendar'));

const initialFormState: FormStateData = {
    crop: '',
    location: '',
    customProblem: '',
    imageFile: null,
    imagePreview: null,
    symptomOnset: '',
    affectedArea: '',
    soilType: '',
    previousCrop: '',
    weatherData: null,
};

const initialProfile: UserProfile = {
    xp: 0,
    level: 1,
    badges: BADGE_DEFINITIONS.map(b => ({ ...b, earned: false })),
    subscription: 'starter',
};



type AppTab = 'form' | 'history' | 'education' | 'live' | 'profile' | 'calendar';
type Status = 'idle' | 'loading' | 'chat-loading';
type Theme = 'light' | 'dark';
type SubscriptionPlan = 'payg_test' | 'seasonal_test';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = React.useState<AppTab>('form');
    const [status, setStatus] = React.useState<Status>('idle');
    const [consultations, setConsultations] = React.useState<Consultation[]>([]);
    const [selectedConsultationId, setSelectedConsultationId] = React.useState<string | null>(null);
    const [theme, setTheme] = React.useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        if (savedTheme) {
            if (savedTheme === 'dark') document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
            return savedTheme;
        }
        return 'dark';
    });
    const [showOnboarding, setShowOnboarding] = React.useState<boolean>(false);
    const { addToast } = useToast();

    const [userProfile, setUserProfile] = React.useState<UserProfile>(initialProfile);
    const [notifications, setNotifications] = React.useState<AlertNotification[]>([]);
    const [animationClass, setAnimationClass] = React.useState('animate-view-enter');
    const [isNavigating, setIsNavigating] = React.useState(false);
    const [formData, setFormData] = React.useState<FormStateData>(initialFormState);
    const [isPricingModalOpen, setIsPricingModalOpen] = React.useState(false);
    const [selectedPlan, setSelectedPlan] = React.useState<SubscriptionPlan | null>(null);
    const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);

    // Online Status and Confirmation Modal States
    const [isOnline, setIsOnline] = React.useState<boolean>(navigator.onLine);
    const [confirmModal, setConfirmModal] = React.useState<{ isOpen: boolean; title: string; message: string; onConfirm: () => void } | null>(null);

    React.useEffect(() => {
        const handleOnlineStatus = () => setIsOnline(navigator.onLine);
        window.addEventListener('online', handleOnlineStatus);
        window.addEventListener('offline', handleOnlineStatus);
        return () => {
            window.removeEventListener('online', handleOnlineStatus);
            window.removeEventListener('offline', handleOnlineStatus);
        };
    }, []);

    React.useEffect(() => {
        const initApp = async () => {
            // One-time LocalStorage to IndexedDB migration
            try {
                const localHistory = window.localStorage.getItem(STORAGE_KEYS.HISTORY);
                if (localHistory) {
                    await setDbItem(STORAGE_KEYS.HISTORY, JSON.parse(localHistory));
                    window.localStorage.removeItem(STORAGE_KEYS.HISTORY);
                }
                const localQueue = window.localStorage.getItem(STORAGE_KEYS.OFFLINE_QUEUE);
                if (localQueue) {
                    await setDbItem(STORAGE_KEYS.OFFLINE_QUEUE, JSON.parse(localQueue));
                    window.localStorage.removeItem(STORAGE_KEYS.OFFLINE_QUEUE);
                }
                const localProfile = window.localStorage.getItem(STORAGE_KEYS.PROFILE);
                if (localProfile) {
                    await setDbItem(STORAGE_KEYS.PROFILE, JSON.parse(localProfile));
                    window.localStorage.removeItem(STORAGE_KEYS.PROFILE);
                }
            } catch (e) { console.error("Migration error", e); }

            const token = localStorage.getItem('token');
            if (token) {
                try {
                    const user = await getMe(token);
                    setIsAuthenticated(true);
                    setUserProfile(prev => ({ ...prev, username: user.username, xp: user.xp })); // Update profile from backend

                    const history = await getHistory();
                    setConsultations(history);
                    await setDbItem(STORAGE_KEYS.HISTORY, history);
                } catch (e) {
                    console.error("Auth failed", e);
                    const history = await getDbItem<Consultation[]>(STORAGE_KEYS.HISTORY);
                    if (history) setConsultations(history);
                    localStorage.removeItem('token');
                }
            } else {
                const history = await getDbItem<Consultation[]>(STORAGE_KEYS.HISTORY);
                if (history) setConsultations(history);
            }

            try {
                const hasCompletedOnboarding = window.localStorage.getItem(STORAGE_KEYS.ONBOARDING);
                if (!hasCompletedOnboarding) setShowOnboarding(true);

                const savedDraft = window.localStorage.getItem(STORAGE_KEYS.FORM_DATA);
                if (savedDraft) setFormData({ ...initialFormState, ...JSON.parse(savedDraft), weatherData: null });

                const savedNotifications = window.localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
                if (savedNotifications) {
                    const parsed = JSON.parse(savedNotifications);
                    setNotifications(parsed.length > 0 ? parsed : [
                        {
                            id: 'welcome-1',
                            date: new Date().toISOString(),
                            message: 'მოგესალმებით თესე-ზე! ატვირთეთ მცენარის ფოტო და მიიღეთ ჭკვიანი აგრო-რჩევები.',
                            read: false,
                        },
                        {
                            id: 'welcome-2',
                            date: new Date(Date.now() - 3600000).toISOString(),
                            message: 'სისტემის განახლება: დაემატა ამინდის პროგნოზი და რეგიონული რეკომენდაციები.',
                            read: false,
                        }
                    ]);
                } else {
                    const initialAlerts = [
                        {
                            id: 'welcome-1',
                            date: new Date().toISOString(),
                            message: 'მოგესალმებით თესე-ზე! ატვირთეთ მცენარის ფოტო და მიიღეთ ჭკვიანი აგრო-რჩევები.',
                            read: false,
                        },
                        {
                            id: 'welcome-2',
                            date: new Date(Date.now() - 3600000).toISOString(),
                            message: 'სისტემის განახლება: დაემატა ამინდის პროგნოზი და რეგიონული რეკომენდაციები.',
                            read: false,
                        }
                    ];
                    setNotifications(initialAlerts);
                    window.localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(initialAlerts));
                }
            } catch (e) { console.error("Failed to load local storage data", e); }
        };

        initApp();
    }, []);

    React.useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const addXp = React.useCallback((amount: number) => {
        setUserProfile(prevProfile => {
            const newXp = prevProfile.xp + amount;
            const xpForNextLevel = prevProfile.level * LEVEL_UP_XP_BASE;
            let newLevel = prevProfile.level;

            if (newXp >= xpForNextLevel) {
                newLevel += 1;
                addToast(`გილოცავთ! თქვენ გადახვედით მე-${newLevel} დონეზე!`, 'success');
            }

            const updatedProfile = { ...prevProfile, xp: newXp, level: newLevel };
            setDbItem(STORAGE_KEYS.PROFILE, updatedProfile);
            return updatedProfile;
        });
    }, [addToast]);

    const awardBadge = React.useCallback((badgeId: string) => {
        setUserProfile(prevProfile => {
            const badge = prevProfile.badges.find(b => b.id === badgeId);
            if (badge && !badge.earned) {
                const updatedBadges = prevProfile.badges.map(b =>
                    b.id === badgeId ? { ...b, earned: true } : b
                );
                const updatedProfile = { ...prevProfile, badges: updatedBadges };
                setDbItem(STORAGE_KEYS.PROFILE, updatedProfile);
                addToast(`ახალი მიღწევა: "${badge.name}"!`, 'success');
                return updatedProfile;
            }
            return prevProfile;
        });
    }, [addToast]);

    const processOfflineQueue = React.useCallback(async () => {
        let queue: { id: string, formData: FormStateData }[] = [];
        try { queue = await getDbItem<{ id: string, formData: FormStateData }[]>(STORAGE_KEYS.OFFLINE_QUEUE) || []; } catch { /* ignore */ }
        if (queue.length === 0 || !navigator.onLine) return;
        addToast(`ინტერნეტ კავშირი აღდგა! ${queue.length} შენახული კონსულტაცია იგზავნება...`, 'info');
        const submissions = queue.map(async item => {
            try {
                const advice = await getAgronomyAdvice(item.formData);
                const firstModelMessage: ChatMessage = { role: 'model', parts: [{ text: `**დიაგნოზი:** ${advice.short_description}`, advice: advice }], timestamp: new Date().toISOString() };
                const newConsultation: Consultation = { id: item.id, date: item.id, advice: advice, imagePreview: item.formData.imagePreview, imageFile: item.formData.imageFile, feedback: undefined, chatHistory: [firstModelMessage] };
                return { ...newConsultation, success: true };
            } catch (err) { return { id: item.id, success: false }; }
        });
        const results = await Promise.all(submissions);
        const successful = results.filter(r => r.success) as Consultation[];
        const successfulIds = successful.map(s => s.id);
        if (successful.length > 0) {
            setConsultations(prev => {
                const updated = [...prev, ...successful];
                setDbItem(STORAGE_KEYS.HISTORY, updated);
                return updated;
            });
        }
        const remainingQueue = queue.filter(item => !successfulIds.includes(item.id));
        if (remainingQueue.length > 0) await setDbItem(STORAGE_KEYS.OFFLINE_QUEUE, remainingQueue);
        else await removeDbItem(STORAGE_KEYS.OFFLINE_QUEUE);
    }, [addToast]);

    const processOfflineQueueRef = React.useRef(processOfflineQueue);
    React.useEffect(() => {
        processOfflineQueueRef.current = processOfflineQueue;
    }, [processOfflineQueue]);

    React.useEffect(() => {
        const handleOnline = () => {
            processOfflineQueueRef.current();
        };
        processOfflineQueueRef.current();
        window.addEventListener('online', handleOnline);
        return () => window.removeEventListener('online', handleOnline);
    }, []);

    const handleFormChange = React.useCallback((newData: Partial<FormStateData>) => {
        setFormData(prevData => {
            const updatedData = { ...prevData, ...newData };
            try { const { weatherData, ...draftToSave } = updatedData; window.localStorage.setItem(STORAGE_KEYS.FORM_DATA, JSON.stringify(draftToSave)); } catch (e) { console.error("Failed to save form draft", e); }
            return updatedData;
        });
    }, []);

    const clearForm = React.useCallback(() => {
        setFormData(initialFormState);
        try { window.localStorage.removeItem(STORAGE_KEYS.FORM_DATA); } catch (e) { console.error("Failed to clear form draft", e); }
    }, []);

    const handleSubmit = React.useCallback(async () => {
        if (!navigator.onLine) {
            const id = new Date().toISOString();
            let queue = [];
            try { queue = await getDbItem<{ id: string, formData: FormStateData }[]>(STORAGE_KEYS.OFFLINE_QUEUE) || []; } catch { /* ignore */ }
            queue.push({ id, formData });
            await setDbItem(STORAGE_KEYS.OFFLINE_QUEUE, queue);
            addToast('თქვენ ხაზგარეშე ხართ. კონსულტაცია შეინახა.', 'info');
            clearForm();
            return;
        }
        setStatus('loading');
        setSelectedConsultationId(null);
        try {
            const advice = await getAgronomyAdvice(formData);
            const firstModelMessage: ChatMessage = { role: 'model', parts: [{ text: `**დიაგნოზი:** ${advice.short_description}`, advice: advice }], timestamp: new Date().toISOString() };
            const newConsultation: Consultation = { id: new Date().toISOString(), date: new Date().toISOString(), advice: advice, imagePreview: formData.imagePreview, imageFile: formData.imageFile, feedback: undefined, chatHistory: [firstModelMessage] };

            setConsultations(prev => {
                const updatedHistory = [...prev, newConsultation];
                setDbItem(STORAGE_KEYS.HISTORY, updatedHistory);

                // Award badges and XP using timeout to run after render
                const prevLength = prev.length;
                setTimeout(() => {
                    addXp(XP_AMOUNTS.NEW_CONSULTATION);
                    if (formData.imageFile) addXp(XP_AMOUNTS.ADD_PHOTO);
                    if (prevLength === 0) awardBadge('first-consultation');
                    if (formData.imageFile) awardBadge('photo-analyst');
                    if (prevLength + 1 >= 10) awardBadge('seasoned-farmer');
                }, 0);

                return updatedHistory;
            });

            clearForm();
            setActiveTab('history');
            setSelectedConsultationId(newConsultation.id);
        } catch (err) {
            console.error(err);
            let errorMessage = 'დაუკავშირდით ადმინისტრაციას.';
            if (err instanceof Error) {
                if (err.message.includes('Failed to fetch')) {
                    errorMessage = 'ვერ ხერხდება სერვერთან დაკავშირება. დარწმუნდით, რომ ბექენდი ჩართულია.';
                } else {
                    errorMessage = err.message;
                }
            }
            addToast(`შეცდომა: ${errorMessage}`, 'error');
        } finally { setStatus('idle'); }
    }, [formData, clearForm, addToast, addXp, awardBadge]);

    const handleSendChatMessage = React.useCallback(async (consultationId: string, messageText: string, imageFile: ImageFile | null) => {
        setStatus('chat-loading');
        const userParts: ChatMessagePart[] = [];
        if (messageText) userParts.push({ text: messageText });
        if (imageFile) userParts.push({ inlineData: { mimeType: imageFile.mimeType, data: imageFile.base64 } });
        const userMessage: ChatMessage = { role: 'user', parts: userParts, timestamp: new Date().toISOString() };

        let targetConsultation: Consultation | undefined;
        let newHistory: ChatMessage[] = [];

        setConsultations(prev => {
            targetConsultation = prev.find(c => c.id === consultationId);
            if (!targetConsultation) return prev;
            newHistory = [...targetConsultation.chatHistory, userMessage];
            return prev.map(c => c.id === consultationId ? { ...c, chatHistory: newHistory } : c);
        });

        // Wait, if targetConsultation wasn't found, targetConsultation will be undefined
        if (!targetConsultation) {
            addToast('კონსულტაცია ვერ მოიძებნა.', 'error');
            setStatus('idle');
            return;
        }

        try {
            const aiResponse = await continueChat(newHistory, targetConsultation.advice);
            setConsultations(prev => {
                const finalHistory = prev.map(c => c.id === consultationId ? { ...c, chatHistory: [...c.chatHistory, aiResponse] } : c);
                setDbItem(STORAGE_KEYS.HISTORY, finalHistory);
                return finalHistory;
            });
            addXp(XP_AMOUNTS.SEND_CHAT_MESSAGE);
        } catch (err) {
            console.error(err);
            addToast('შეტყობინების გაგზავნა ვერ მოხერხდა.', 'error');
            setConsultations(prev => prev.map(c => c.id === consultationId ? { ...c, chatHistory: c.chatHistory.slice(0, -1) } : c));
        } finally { setStatus('idle'); }
    }, [addToast, addXp]);

    const toggleTheme = React.useCallback(() => {
        setTheme(prev => {
            const next = prev === 'light' ? 'dark' : 'light';
            localStorage.setItem('theme', next);
            if (next === 'dark') {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
            return next;
        });
    }, []);

    const navigate = React.useCallback((updateFn: () => void) => {
        if (isNavigating) return;
        setIsNavigating(true);
        setAnimationClass('animate-view-exit');
        setTimeout(() => {
            updateFn();
            setAnimationClass('animate-view-enter');
            setIsNavigating(false);
        }, 200);
    }, [isNavigating]);

    const handleTabChange = React.useCallback((tab: AppTab) => {
        if (tab === activeTab && !selectedConsultationId) return;
        navigate(() => { setActiveTab(tab); setSelectedConsultationId(null); });
    }, [activeTab, selectedConsultationId, navigate]);

    const handleViewConsultation = React.useCallback((id: string) => {
        navigate(() => { setSelectedConsultationId(id); setActiveTab('history'); });
    }, [navigate]);

    const handleBackToHistory = React.useCallback(() => { navigate(() => { setSelectedConsultationId(null); }); }, [navigate]);

    const handleEditConsultation = React.useCallback((consultation: Consultation) => {
        navigate(() => {
            const { user_inputs } = consultation.advice;
            handleFormChange({
                crop: user_inputs.crop, location: user_inputs.location, customProblem: user_inputs.additional_notes || '', imageFile: consultation.imageFile || null, imagePreview: consultation.imagePreview || null, symptomOnset: user_inputs.symptom_onset || '', affectedArea: user_inputs.affected_area || '', soilType: user_inputs.soil_type || '', previousCrop: user_inputs.previous_crop || '', weatherData: null,
            });
            setSelectedConsultationId(null);
            setActiveTab('form');
        });
    }, [navigate, handleFormChange]);

    const handleClearHistory = React.useCallback(() => {
        setConfirmModal({
            isOpen: true,
            title: 'ისტორიის გასუფთავება',
            message: 'გსურთ ისტორიის გასუფთავება?',
            onConfirm: async () => {
                setConsultations([]);
                await removeDbItem(STORAGE_KEYS.HISTORY);
                addToast('ისტორია გასუფთავდა.', 'success');
                setConfirmModal(null);
            }
        });
    }, [addToast]);

    const handleDeleteConsultation = React.useCallback((id: string) => {
        setConfirmModal({
            isOpen: true,
            title: 'კონსულტაციის წაშლა',
            message: 'წავშალოთ ეს კონსულტაცია?',
            onConfirm: async () => {
                const updatedHistory = consultations.filter(c => c.id !== id);
                setConsultations(updatedHistory);
                await setDbItem(STORAGE_KEYS.HISTORY, updatedHistory);
                addToast('წაიშალა.', 'success');
                if (selectedConsultationId === id) setSelectedConsultationId(null);
                setConfirmModal(null);

                if (navigator.onLine) {
                    try {
                        await deleteConsultation(id);
                    } catch (e) {
                        console.error("Failed to delete from backend", e);
                    }
                }
            }
        });
    }, [consultations, selectedConsultationId, addToast]);

    const handleRateConsultation = React.useCallback(async (id: string, feedback: Feedback) => {
        const updatedHistory = consultations.map(c => c.id === id ? { ...c, feedback } : c);
        setConsultations(updatedHistory);
        await setDbItem(STORAGE_KEYS.HISTORY, updatedHistory);
        addToast('მადლობა შეფასებისთვის!', 'success');
        addXp(XP_AMOUNTS.ADD_FEEDBACK);
        awardBadge('feedback-provider');

        if (navigator.onLine) {
            try {
                await submitFeedback(id, feedback);
            } catch (e) {
                console.error("Failed to submit feedback to backend", e);
            }
        }
    }, [consultations, addToast, addXp, awardBadge]);

    const handleOnboardingComplete = React.useCallback(() => { try { window.localStorage.setItem(STORAGE_KEYS.ONBOARDING, 'true'); setShowOnboarding(false); } catch (e) { console.error(e); } }, []);

    const addNotification = React.useCallback((message: string) => { const newNotification: AlertNotification = { id: new Date().toISOString(), date: new Date().toISOString(), message, read: false }; setNotifications(prev => { const updated = [newNotification, ...prev]; window.localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated)); return updated; }); }, []);

    const handlePlanSelect = React.useCallback((plan: SubscriptionPlan) => {
        setSelectedPlan(plan);
        if (!isAuthenticated) {
            setIsAuthModalOpen(true);
        } else {
            setIsPricingModalOpen(true);
        }
    }, [isAuthenticated]);

    const handleActivateSubscription = React.useCallback(() => { if (!selectedPlan) return; setUserProfile(prev => { const updatedProfile = { ...prev, subscription: selectedPlan }; setDbItem(STORAGE_KEYS.PROFILE, updatedProfile); return updatedProfile; }); addToast('გამოწერა გააქტიურდა!', 'success'); setIsPricingModalOpen(false); setSelectedPlan(null); }, [selectedPlan, addToast]);

    const handleStartConsultationFromLive = React.useCallback((imageFile: ImageFile, analysis: LiveAnalysisResult) => { navigate(() => { const findingsText = analysis.findings.map(f => f.label).join(', '); handleFormChange({ imageFile: imageFile, imagePreview: `data:${imageFile.mimeType};base64,${imageFile.base64}`, customProblem: `Live ანალიზმა აღმოაჩინა: ${findingsText}`, crop: '', location: '', symptomOnset: '', affectedArea: '', soilType: '', previousCrop: '', weatherData: null }); setActiveTab('form'); }); }, [navigate, handleFormChange]);


    const handleLogout = React.useCallback(() => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setConsultations([]);
        addToast('სისტემიდან გამოსვლა წარმატებით განხორციელდა.', 'info');
    }, [addToast]);

    const renderContent = () => {
        if (status === 'loading') return <AiProcessingView />;

        const selectedConsultation = consultations.find(c => c.id === selectedConsultationId);

        if (selectedConsultation) {
            return <AiResponse consultation={selectedConsultation} onBackToHistory={handleBackToHistory} onRate={(feedback) => handleRateConsultation(selectedConsultation.id, feedback)} onEdit={handleEditConsultation} addToast={addToast} onSendMessage={handleSendChatMessage} isChatLoading={status === 'chat-loading'} />;
        }

        switch (activeTab) {
            case 'history': return <ConsultationHistory consultations={consultations} onViewConsultation={handleViewConsultation} onClearHistory={handleClearHistory} onDeleteConsultation={handleDeleteConsultation} onStartNew={() => navigate(() => setActiveTab('form'))} />;
            case 'form': return <ConsultationForm formData={formData} onFormChange={handleFormChange} onSubmit={handleSubmit} onClearForm={clearForm} />;
            default:
                return (
                    <React.Suspense fallback={
                        <div className="flex flex-col items-center justify-center p-12 min-h-[300px]">
                            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin"></div>
                            <p className="text-emerald-100/60 mt-4 text-sm font-medium">იტვირთება...</p>
                        </div>
                    }>
                        {(() => {
                            switch (activeTab) {
                                case 'education': return <EducationalCenter />;
                                case 'live': return <LiveDiagnosis onStartConsultation={handleStartConsultationFromLive} />;
                                case 'calendar': return <Calendar consultations={consultations} />;
                                case 'profile': return <Profile profile={userProfile} consultations={consultations} onLogout={handleLogout} />;
                                default: return null;
                            }
                        })()}
                    </React.Suspense>
                );
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] relative overflow-x-hidden text-gray-100 selection:bg-emerald-500/30">

            {/* Ambient Background Effects */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] -z-10 pointer-events-none opacity-60" />
            <div className="fixed bottom-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] -z-10 pointer-events-none opacity-50" />

            {showOnboarding && <OnboardingWizard onComplete={handleOnboardingComplete} />}
            <Header theme={theme} onToggleTheme={toggleTheme} notifications={notifications} setNotifications={setNotifications} isOnline={isOnline} />

            <main className="flex-grow flex flex-col items-center px-4 pt-28 pb-32 max-w-3xl mx-auto w-full space-y-6">

                {/* Welcome Message (Only show on Form tab) */}
                {activeTab === 'form' && !selectedConsultationId && (
                    <div className="text-center mb-4 animate-view-enter px-4">
                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 via-teal-100 to-emerald-200 font-sans drop-shadow-sm leading-tight">
                            მცენარეების ჭკვიანი მეგობარი
                        </h2>
                        <p className="text-emerald-100/60 mt-3 text-base md:text-lg font-light max-w-xl mx-auto">ატვირთე ფოტო და მიიღე აგრო-რჩევები წამებში</p>
                    </div>
                )}

                {/* Main Content Area - Wrapped in Glass */}
                <div className="w-full">
                    <GlassCard className="p-6 md:p-8 min-h-[400px]">
                        <div key={activeTab + (selectedConsultationId || status)} className={status === 'loading' ? 'animate-view-enter' : animationClass}>
                            {renderContent()}
                        </div>
                    </GlassCard>
                </div>

                {activeTab === 'form' && !selectedConsultationId && <Pricing onPlanSelect={handlePlanSelect} />}

            </main>

            <AppNav activeTab={activeTab} onTabChange={handleTabChange} historyCount={consultations.length} />

            <div className="pb-24">
                <Footer />
            </div>

            <Modal isOpen={isPricingModalOpen} onClose={() => setIsPricingModalOpen(false)} title="გამოწერის გააქტიურება">
                <PaymentForm plan={selectedPlan} onSuccess={handleActivateSubscription} onCancel={() => setIsPricingModalOpen(false)} />
            </Modal>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                onLoginSuccess={async (token, user) => {
                    setIsAuthenticated(true);
                    setIsAuthModalOpen(false);
                    addToast(`გამარჯობა, ${user.username}!`, 'success');
                    try {
                        const history = await getHistory();
                        setConsultations(prev => {
                            const guestConsultations = prev.filter(c => c.id.startsWith('guest-') || !history.some(h => h.id === c.id));
                            const merged = [...guestConsultations, ...(history || [])];
                            setDbItem(STORAGE_KEYS.HISTORY, merged);
                            return merged;
                        });
                        const me = await getMe(token);
                        setUserProfile(prev => ({ 
                            ...prev, 
                            username: me.username, 
                            xp: me.xp, 
                            subscription: (me.subscription as any) || prev.subscription 
                        }));
                    } catch (e) { console.error(e); }
                    if (selectedPlan) {
                        setIsPricingModalOpen(true);
                    }
                }}
            />

            {confirmModal && (
                <Modal
                    isOpen={confirmModal.isOpen}
                    onClose={() => setConfirmModal(null)}
                    title={confirmModal.title}
                >
                    <div className="space-y-4">
                        <p className="text-gray-700 dark:text-gray-300">{confirmModal.message}</p>
                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                onClick={() => setConfirmModal(null)}
                                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-750 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold transition-colors"
                            >
                                გაუქმება
                            </button>
                            <button
                                onClick={confirmModal.onConfirm}
                                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors shadow-md"
                            >
                                დადასტურება
                            </button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
};
export default App;
import React from 'react';

export interface ImageFile {
    base64: string;
    mimeType: string;
}

export interface UserInputSummary {
    location: string;
    crop: string;
    weather_summary: string; // Updated from 'weather' to 'weather_summary' for clarity
    symptom_onset?: string;
    affected_area?: string;
    additional_notes?: string;
    soil_type?: string;
    previous_crop?: string;
}

export interface AiAdvice {
    user_inputs: UserInputSummary;
    severity_score: number;
    short_description: string;
    confidence_score: number;
    probable_causes: {
        cause: string;
        likelihood: string;
        solution_hint: string;
        reasoning: string;
    }[];
    differential_diagnosis: {
        cause: string;
        reasoning: string;
    }[];
    actions: {
        now: string[];
        one_week: string[];
        season: string[];
    };
    prevention_and_safety: {
        prevention: string[];
        safety: string[];
    };
    economic_impact: string;
    disclaimer: string;
}

export interface Feedback {
    rating: number;
    tags?: string[];
    comment?: string;
}

// --- NEW CHAT TYPES ---
export interface ChatMessagePart {
    text?: string;
    inlineData?: {
        mimeType: string;
        data: string; // Base64 string
    };
    advice?: AiAdvice;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: ChatMessagePart[];
    // Add a timestamp for UI display
    timestamp: string;
}


export interface Consultation {
    id: string;
    date: string;
    advice: AiAdvice;
    imagePreview?: string | null;
    imageFile?: ImageFile | null;
    image_url?: string | null;
    feedback?: Feedback;
    chatHistory: ChatMessage[]; // Replaces followUps
}

// Weather Data types
export interface CurrentWeather {
    temperature: number;
    weatherCode: number;
    condition: string;
}

export interface DailyForecast {
    date: string;
    weatherCode: number;
    condition: string;
    maxTemp: number;
    minTemp: number;
}

export interface WeatherData {
    current: CurrentWeather;
    forecast: DailyForecast[];
}

// Form State
export interface FormStateData {
    crop: string;
    location: string;
    customProblem: string;
    imageFile: ImageFile | null;
    imagePreview: string | null;
    symptomOnset?: string;
    affectedArea?: string;
    weatherData?: WeatherData | null;
    soilType?: string;
    previousCrop?: string;
}

// Toast notification types
export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
    id: string;
    message: string;
    type: ToastType;
}

export interface ToastContextType {
    addToast: (message: string, type?: ToastType) => void;
}

// AI Photo Pre-analysis result
export interface PhotoAnalysisResult {
    suggested_crop: string;
    observed_symptoms: string[];
}

// --- LIVE ANALYSIS / AR TYPES ---
export interface LiveAnalysisFinding {
    label: string;
    description: string;
    boundingBox: [number, number, number, number]; // [y_min, x_min, y_max, x_max]
}

export interface LiveAnalysisResult {
    findings: LiveAnalysisFinding[];
}


// --- NEW FEATURE TYPES ---

// Educational Center
export interface Article {
    id: string;
    title: string;
    summary: string;
    category: string;
    // Content can be simple text or even markdown if we add a parser
    content: string;
    imageUrl: string;
}

// Proactive Notifications
export interface AlertNotification {
    id: string;
    date: string;
    message: string;
    read: boolean;
}

// Gamification / User Profile
export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    earned: boolean;
}

export interface UserProfile {
    xp: number;
    level: number;
    badges: Badge[];
    subscription: 'starter' | 'payg_test' | 'seasonal_test' | 'expert_test';
}

export type SubscriptionPlan = 'payg_test' | 'seasonal_test' | 'expert_test';

// Calendar
export interface CalendarTask {
    date: string;
    tasks: {
        description: string;
        type: 'care' | 'prevention' | 'info';
    }[];
}

// Analytics Dashboard
export interface ChartDataPoint {
    label: string;
    value: number;
}
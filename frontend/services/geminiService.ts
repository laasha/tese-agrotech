import type { FormStateData, ImageFile, AiAdvice, ChatMessage, PhotoAnalysisResult, DailyForecast, Consultation, WeatherData, CalendarTask, LiveAnalysisResult } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL ?? "";
const API_URL = `${BASE_URL}/api/gemini`;

const getAuthHeaders = (): HeadersInit => {
    const token = localStorage.getItem('token');
    return token ? {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
    } : {
        'Content-Type': 'application/json'
    };
};

/**
 * Main function to get AI agronomy advice based on user input
 */
export const getAgronomyAdvice = async (data: FormStateData): Promise<AiAdvice> => {
    try {
        console.log('🔍 Starting agronomy advice analysis via proxy...', { crop: data.crop, location: data.location });

        const response = await fetch(`${API_URL}/advice`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => ({}));
            throw new Error(errBody.detail || 'Failed to get agronomy advice');
        }

        const advice: AiAdvice = await response.json();
        console.log('✅ Successfully parsed AI advice from proxy');
        return advice;

    } catch (error) {
        console.error('❌ Error in getAgronomyAdvice:', error);
        throw error;
    }
};

/**
 * Continue chat conversation with follow-up questions
 */
export const continueChat = async (history: ChatMessage[], originalAdvice: AiAdvice): Promise<ChatMessage> => {
    try {
        console.log('💬 Continuing chat conversation via proxy...');

        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                history,
                original_advice: originalAdvice
            })
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => ({}));
            throw new Error(errBody.detail || 'Failed to continue chat');
        }

        const chatMessage: ChatMessage = await response.json();
        console.log('✅ Chat response received from proxy');
        return chatMessage;

    } catch (error) {
        console.error('❌ Error in continueChat:', error);
        throw error;
    }
};

/**
 * Get quick photo analysis (crop detection and symptom extraction)
 */
export const getPhotoAnalysis = async (imageFile: ImageFile): Promise<PhotoAnalysisResult> => {
    try {
        console.log('📸 Starting photo analysis via proxy...');

        const response = await fetch(`${API_URL}/photo-analysis`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ imageFile })
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => ({}));
            throw new Error(errBody.detail || 'Failed to analyze photo');
        }

        const analysis: PhotoAnalysisResult = await response.json();
        console.log('✅ Photo analysis complete via proxy:', analysis);
        return analysis;

    } catch (error) {
        console.error('❌ Error in getPhotoAnalysis:', error);
        return {
            suggested_crop: 'უცნობი',
            observed_symptoms: ['ფოტოს ანალიზი ვერ მოხერხდა']
        };
    }
};

/**
 * Get region from GPS coordinates using Gemini
 */
export const getRegionFromCoordinates = async (latitude: number, longitude: number): Promise<string> => {
    try {
        console.log('📍 Getting region from coordinates via proxy:', { latitude, longitude });

        const response = await fetch(`${API_URL}/region`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ latitude, longitude })
        });

        if (!response.ok) {
            throw new Error('Failed to get region from coordinates');
        }

        const data = await response.json();
        console.log('✅ Region identified via proxy:', data.region);
        return data.region;

    } catch (error) {
        console.error('❌ Error in getRegionFromCoordinates:', error);
        return 'თბილისი'; // Default fallback
    }
};

/**
 * Get proactive weather-based alerts
 */
export const getProactiveAlerts = async (crop: string, forecast: DailyForecast[]): Promise<string | null> => {
    try {
        console.log('🌤️ Checking for proactive alerts via proxy...', { crop, forecastDays: forecast.length });

        const response = await fetch(`${API_URL}/alerts`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ crop, forecast })
        });

        if (!response.ok) {
            throw new Error('Failed to get alerts');
        }

        const data = await response.json();
        console.log('⚠️ Alert generated via proxy:', data.alert);
        return data.alert;

    } catch (error) {
        console.error('❌ Error in getProactiveAlerts:', error);
        return null;
    }
};

/**
 * Live plant disease analysis with bounding box detection
 */
export const getLiveAnalysis = async (imageFile: ImageFile): Promise<LiveAnalysisResult> => {
    try {
        console.log('🔬 Starting live analysis via proxy...');

        const response = await fetch(`${API_URL}/live-analysis`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ imageFile })
        });

        if (!response.ok) {
            const errBody = await response.json().catch(() => ({}));
            throw new Error(errBody.detail || 'Failed to get live analysis');
        }

        const result: LiveAnalysisResult = await response.json();
        console.log('✅ Live analysis complete via proxy:', result.findings.length, 'findings');
        return result;

    } catch (error) {
        console.error('❌ Error in getLiveAnalysis:', error);
        throw error;
    }
};

/**
 * Generate personalized 7-day calendar based on last consultation and weather
 */
export const getPersonalizedCalendar = async (lastConsultation: Consultation, weather: WeatherData | null): Promise<CalendarTask[]> => {
    try {
        console.log('📅 Generating personalized calendar via proxy...');

        const response = await fetch(`${API_URL}/calendar`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                lastConsultation,
                weather
            })
        });

        if (!response.ok) {
            throw new Error('Failed to generate personalized calendar');
        }

        const parsedResponse: { day_offset: number; tasks: { description: string; type: 'care' | 'prevention' | 'info' }[] }[] = await response.json();
        const today = new Date();
        const calendarTasks: CalendarTask[] = [];

        for (let i = 0; i < 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            const dayData = parsedResponse.find(p => p.day_offset === i);
            calendarTasks.push({
                date: date.toISOString(),
                tasks: dayData ? dayData.tasks : [],
            });
        }

        console.log('✅ Calendar generated via proxy:', calendarTasks.length, 'days');
        return calendarTasks;

    } catch (error) {
        console.error('❌ Error in getPersonalizedCalendar:', error);
        throw error;
    }
};

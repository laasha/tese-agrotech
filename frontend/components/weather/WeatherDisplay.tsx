import React from 'react';
import type { WeatherData } from '../../types';
import WeatherIcon from './WeatherIcon';

interface WeatherDisplayProps {
    weatherData: WeatherData | null | undefined;
    isLoading: boolean;
    error: string | null;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weatherData, isLoading, error }) => {
    if (isLoading) {
        return (
            <div className="p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-3 bg-red-50 dark:bg-red-900/40 rounded-lg border border-red-200 dark:border-red-700">
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
            </div>
        );
    }

    if (!weatherData) {
        return null; // Don't render anything if there's no location or it's an indoor one
    }

    const { current } = weatherData;

    return (
        <div className="p-3 bg-blue-50 dark:bg-blue-900/40 rounded-lg border border-blue-200 dark:border-blue-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <WeatherIcon weatherCode={current.weatherCode} className="w-8 h-8 text-blue-600 dark:text-blue-300" />
                <div>
                    <p className="font-bold text-lg text-blue-800 dark:text-blue-200">{current.temperature}°C</p>
                    <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">{current.condition}</p>
                </div>
            </div>
        </div>
    );
};

export default WeatherDisplay;
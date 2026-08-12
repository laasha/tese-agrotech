import React from 'react';
import AlertTriangleIcon from '../icons/AlertTriangleIcon';

interface WeatherAlertProps {
    alertText: string | null;
    isLoading: boolean;
}

const WeatherAlert: React.FC<WeatherAlertProps> = ({ alertText, isLoading }) => {
    if (isLoading) {
        return (
            <div className="p-3 bg-gray-100 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
            </div>
        );
    }

    if (!alertText) {
        return null;
    }

    return (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/40 rounded-lg border border-yellow-200 dark:border-yellow-700 flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
                <AlertTriangleIcon className="w-5 h-5 text-yellow-600 dark:text-yellow-300" />
            </div>
            <div>
                <h4 className="font-bold text-yellow-800 dark:text-yellow-200">პროგნოზზე დაფუძნებული გაფრთხილება</h4>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">{alertText}</p>
            </div>
        </div>
    );
};

export default WeatherAlert;
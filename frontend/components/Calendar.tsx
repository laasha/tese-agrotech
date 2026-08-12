import React, { useMemo, useState, useEffect } from 'react';
import type { Consultation, CalendarTask, WeatherData } from '../types';
import { getPersonalizedCalendar } from '../services/geminiService';
import { getWeatherByLocation } from '../services/weatherService';
import CalendarDaysIcon from './icons/CalendarDaysIcon';
import CheckIcon from './icons/CheckIcon';
import ZapIcon from './icons/ZapIcon';
import InfoIcon from './icons/InfoIcon';
import SkeletonLoader from './SkeletonLoader';

interface CalendarProps {
    consultations: Consultation[];
}

const TaskTypeIcon: React.FC<{ type: 'care' | 'prevention' | 'info' }> = ({ type }) => {
    switch (type) {
        case 'care':
            return <CheckIcon className="w-4 h-4 text-blue-500" />;
        case 'prevention':
            return <ZapIcon className="w-4 h-4 text-yellow-500" />;
        case 'info':
            return <InfoIcon className="w-4 h-4 text-gray-500" />;
        default:
            return null;
    }
};

const CalendarSkeleton: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
            <div key={i} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 space-y-3">
                <SkeletonLoader className="h-5 w-3/4" />
                <SkeletonLoader className="h-10 w-full" />
                <SkeletonLoader className="h-10 w-full" />
            </div>
        ))}
    </div>
);


const Calendar: React.FC<CalendarProps> = ({ consultations }) => {
    const [calendarData, setCalendarData] = useState<CalendarTask[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const lastConsultation = useMemo(() => {
        if (consultations.length === 0) return null;
        return [...consultations].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
    }, [consultations]);

    useEffect(() => {
        if (!lastConsultation) {
            setIsLoading(false);
            return;
        }

        const generateCalendar = async () => {
            setIsLoading(true);
            setError(null);
            try {
                let weatherData: WeatherData | null = null;
                const location = lastConsultation.advice.user_inputs.location;
                if (location && !["სათბური", "ოთახის პირობები"].includes(location)) {
                    weatherData = await getWeatherByLocation(location);
                }
                const tasks = await getPersonalizedCalendar(lastConsultation, weatherData);
                setCalendarData(tasks);
            } catch (err) {
                console.error("Failed to generate calendar:", err);
                setError(err instanceof Error ? err.message : "კალენდრის გენერაცია ვერ მოხერხდა.");
            } finally {
                setIsLoading(false);
            }
        };

        generateCalendar();
    }, [lastConsultation]);

    const crop = lastConsultation?.advice.user_inputs.crop;

    if (!lastConsultation && !isLoading) {
        return (
            <div className="text-center py-12 px-6 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-800/20">
                <div className="relative inline-block">
                     <div className="absolute -inset-2 bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 opacity-20 blur-xl rounded-full"></div>
                    <CalendarDaysIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto opacity-70 relative" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-800 dark:text-white">კალენდარი ცარიელია</h3>
                <p className="mt-1 text-gray-500 dark:text-gray-400">პერსონალური კალენდრის სანახავად, ჯერ კონსულტაცია უნდა დაიწყოთ.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                    <CalendarDaysIcon className="w-7 h-7 text-gray-500 dark:text-gray-400" />
                    პროაქტიული აგრო-კალენდარი
                </h2>
                {crop && (
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        თქვენი 7-დღიანი გეგმა, რომელიც ითვალისწინებს ამინდის პროგნოზს <strong className="text-[#3BAE4A] dark:text-[#65c372]">{crop}</strong>-სთვის.
                    </p>
                )}
            </div>

            {isLoading ? <CalendarSkeleton /> : error ? (
                <div className="text-center p-8 bg-red-50 dark:bg-red-900/40 rounded-lg">
                    <p className="font-semibold text-red-700 dark:text-red-300">შეცდომა</p>
                    <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {calendarData.map((day, index) => {
                        const date = new Date(day.date);
                        const isToday = new Date().toDateString() === date.toDateString();
                        return (
                            <div key={day.date} className={`rounded-lg border p-4 flex flex-col ${isToday ? 'bg-green-50 dark:bg-[#3BAE4A]/10 border-green-300 dark:border-[#3BAE4A]/40 shadow-lg' : 'bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'}`}>
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className={`font-bold ${isToday ? 'text-[#2f8a3b] dark:text-[#65c372]' : 'text-gray-800 dark:text-gray-200'}`}>
                                        {date.toLocaleDateString('ka-GE', { weekday: 'long' })}
                                    </h3>
                                    <span className={`text-xs font-semibold ${isToday ? 'text-[#3BAE4A] dark:text-[#86d192]' : 'text-gray-500 dark:text-gray-400'}`}>
                                        {date.toLocaleDateString('ka-GE', { month: 'short', day: 'numeric' })}
                                    </span>
                                </div>
                                <div className="space-y-2 flex-grow">
                                    {day.tasks.length > 0 ? (
                                        day.tasks.map((task, taskIndex) => (
                                            <div key={taskIndex} className="flex items-start gap-2 text-sm p-2 rounded-md bg-white/50 dark:bg-black/20">
                                                <div className="flex-shrink-0 mt-0.5"><TaskTypeIcon type={task.type} /></div>
                                                <span className="text-gray-700 dark:text-gray-300">{task.description}</span>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-xs text-gray-400 dark:text-gray-500 italic">
                                            დაგეგმილი სამუშაოები არ არის.
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
             <p className="text-xs text-center text-gray-400 dark:text-gray-500 pt-4">ეს არის AI-ს მიერ გენერირებული სავარაუდო გეგმა. ყოველთვის გაითვალისწინეთ რეალური ამინდის პირობები და მცენარის მდგომარეობა.</p>
        </div>
    );
};

export default Calendar;
import React, { useMemo, useState, useEffect } from 'react';
import type { Consultation, ChartDataPoint } from '../types';
import CropDistributionChart from './charts/CropDistributionChart';
import ConsultationTrendChart from './charts/ConsultationTrendChart';
import LayersIcon from './icons/LayersIcon';
import TrendingUpIcon from './icons/TrendingUpIcon';
import SkeletonLoader from './SkeletonLoader';

interface AnalyticsDashboardProps {
    consultations: Consultation[];
}

const ChartSkeleton: React.FC = () => (
    <div className="space-y-3">
        <SkeletonLoader className="h-5 w-3/4 mb-4" />
        <SkeletonLoader className="h-48 w-full" />
    </div>
);

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ consultations }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate data processing delay for skeleton loaders
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, [consultations]);
    
    const cropDistributionData: ChartDataPoint[] = useMemo(() => {
        if (isLoading) return [];
        const cropCounts = consultations.reduce((acc: Record<string, number>, curr) => {
            const crop = curr.advice.user_inputs.crop;
            acc[crop] = (acc[crop] || 0) + 1;
            return acc;
        }, {});

        return Object.entries(cropCounts)
            .map(([label, value]): ChartDataPoint => ({ label, value: value as number }))
            .sort((a, b) => b.value - a.value);

    }, [consultations, isLoading]);
    
    const consultationTrendData: ChartDataPoint[] = useMemo(() => {
        if (isLoading || consultations.length < 1) return [];

        const monthlyData = consultations.reduce((acc: { [key: string]: number }, c) => {
            const date = new Date(c.date);
            const monthYearKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; // YYYY-MM for sorting
            acc[monthYearKey] = (acc[monthYearKey] || 0) + 1;
            return acc;
        }, {});

        // Sort keys chronologically and map to the final format
        return Object.keys(monthlyData).sort().map(key => {
            const [year, month] = key.split('-');
            const dateLabel = new Date(parseInt(year), parseInt(month) - 1);
            const label = dateLabel.toLocaleDateString('ka-GE', { month: 'short', year: '2-digit' });
            return { label, value: monthlyData[key] };
        });
    }, [consultations, isLoading]);


    return (
        <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <LayersIcon className="w-5 h-5" />
                ჩემი დაფა
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 min-h-[280px]">
                    {isLoading ? <ChartSkeleton /> : (
                        <>
                            <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4">კონსულტაციები კულტურების მიხედვით</h4>
                            {cropDistributionData.length > 0 ? (
                                <CropDistributionChart data={cropDistributionData} />
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">მონაცემები არასაკმარისია...</p>
                            )}
                        </>
                    )}
                </div>
                
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 min-h-[280px]">
                    {isLoading ? <ChartSkeleton /> : (
                        <>
                            <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                                <TrendingUpIcon className="w-5 h-5" />
                                კონსულტაციების დინამიკა
                            </h4>
                            {consultationTrendData.length > 0 ? (
                                <ConsultationTrendChart data={consultationTrendData} />
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400 h-[240px] flex items-center justify-center">მონაცემები არასაკმარისია...</p>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
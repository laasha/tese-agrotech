import React from 'react';
import type { ChartDataPoint } from '../../types';
import TrendingUpIcon from '../icons/TrendingUpIcon';

interface ConsultationTrendChartProps {
    data: ChartDataPoint[];
}

const ConsultationTrendChart: React.FC<ConsultationTrendChartProps> = ({ data }) => {
    if (data.length < 2) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-center p-4 min-h-[200px]">
                <TrendingUpIcon className="w-10 h-10 text-gray-300 dark:text-gray-600 mb-2" />
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">არასაკმარისი მონაცემები</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">ტრენდის საჩვენებლად საჭიროა მინიმუმ 2 თვის მონაცემი.</p>
            </div>
        );
    }

    const width = 500;
    const height = 200;
    const padding = { top: 20, right: 20, bottom: 30, left: 30 };

    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const maxValue = Math.max(...data.map(d => d.value), 1);
    const xStep = chartWidth / (data.length - 1);

    const getCoords = (value: number, index: number) => {
        const x = padding.left + index * xStep;
        const y = padding.top + chartHeight - (value / maxValue) * chartHeight;
        return { x, y };
    };

    const linePath = data.map((d, i) => {
        const { x, y } = getCoords(d.value, i);
        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    const areaPath = `${linePath} L ${padding.left + chartWidth} ${padding.top + chartHeight} L ${padding.left} ${padding.top + chartHeight} Z`;

    return (
        <div className="w-full">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" aria-labelledby="trend-chart-title" role="img">
                <title id="trend-chart-title">კონსულტაციების დინამიკა დროში</title>
                
                <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3BAE4A" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#3BAE4A" stopOpacity={0} />
                    </linearGradient>
                </defs>

                {/* Y-axis grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map(tick => (
                     <g key={tick} className="text-gray-200 dark:text-gray-700">
                        <line 
                            x1={padding.left} 
                            x2={width - padding.right} 
                            y1={padding.top + chartHeight * (1 - tick)} 
                            y2={padding.top + chartHeight * (1 - tick)} 
                            stroke="currentColor" 
                            strokeWidth="1"
                            strokeDasharray="2,3"
                        />
                        <text
                             x={padding.left - 8}
                             y={padding.top + chartHeight * (1 - tick) + 4}
                             textAnchor="end"
                             className="text-xs fill-current text-gray-500 dark:text-gray-400"
                        >
                            {Math.round(tick * maxValue)}
                        </text>
                     </g>
                ))}

                <path d={areaPath} fill="url(#areaGradient)" />
                <path d={linePath} fill="none" stroke="#3BAE4A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                {data.map((d, i) => {
                    const { x, y } = getCoords(d.value, i);
                    return (
                        <g key={i} className="group" tabIndex={0} role="listitem" aria-label={`${d.label}: ${d.value} კონსულტაცია`}>
                            <title>{`${d.label}: ${d.value}`}</title>
                             <circle
                                cx={x}
                                cy={y}
                                r="4"
                                fill="#3BAE4A"
                                stroke="#f9fafb"
                                strokeWidth="2"
                                className="dark:stroke-gray-800"
                            />
                             <text
                                x={x}
                                y={padding.top + chartHeight + 18}
                                textAnchor="middle"
                                className="text-xs font-semibold fill-current text-gray-600 dark:text-gray-300"
                            >
                                {d.label}
                            </text>
                             {/* Tooltip-like value on hover */}
                             <text
                                x={x}
                                y={y - 10}
                                textAnchor="middle"
                                className="text-sm font-bold fill-current text-gray-800 dark:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                {d.value}
                            </text>
                        </g>
                    );
                })}

            </svg>
        </div>
    );
};

export default ConsultationTrendChart;
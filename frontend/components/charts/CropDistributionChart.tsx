import React from 'react';
import type { ChartDataPoint } from '../../types';

interface CropDistributionChartProps {
    data: ChartDataPoint[];
}

const COLORS = ['#3BAE4A', '#5CB86A', '#7CC289', '#9DDCA9', '#BEE6C8'];

const CropDistributionChart: React.FC<CropDistributionChartProps> = ({ data }) => {
    const top5Data = data.slice(0, 5);
    const maxValue = Math.max(...top5Data.map(d => d.value), 1); // Avoid division by zero
    const chartHeight = 200;
    const barPadding = 10;
    const barWidth = 40;
    const chartWidth = top5Data.length * (barWidth + barPadding);

    return (
        <div className="w-full overflow-x-auto pb-4">
            <svg width={chartWidth} height={chartHeight + 40} aria-labelledby="chart-title" role="img">
                <title id="chart-title">კონსულტაციების განაწილება კულტურების მიხედვით</title>
                <g>
                    {top5Data.map((d, i) => {
                        const barHeight = (d.value / maxValue) * chartHeight;
                        const x = i * (barWidth + barPadding);
                        const y = chartHeight - barHeight;
                        const color = COLORS[i % COLORS.length];

                        return (
                            <g key={d.label} className="group" tabIndex={0} role="listitem" aria-label={`${d.label}: ${d.value} კონსულტაცია`}>
                                <title>{`${d.label}: ${d.value}`}</title>
                                <rect
                                    x={x}
                                    y={y}
                                    width={barWidth}
                                    height={barHeight}
                                    fill={color}
                                    className="transition-opacity duration-300 group-hover:opacity-80"
                                    rx="4"
                                    ry="4"
                                />
                                 <text
                                    x={x + barWidth / 2}
                                    y={y - 5}
                                    textAnchor="middle"
                                    className="text-sm font-bold fill-current text-gray-800 dark:text-gray-200"
                                >
                                    {d.value}
                                </text>
                                <text
                                    x={x + barWidth / 2}
                                    y={chartHeight + 15}
                                    textAnchor="middle"
                                    className="text-xs font-medium fill-current text-gray-600 dark:text-gray-400"
                                >
                                    {d.label.length > 8 ? `${d.label.substring(0, 7)}…` : d.label}
                                </text>
                            </g>
                        );
                    })}
                </g>
            </svg>
        </div>
    );
};

export default CropDistributionChart;
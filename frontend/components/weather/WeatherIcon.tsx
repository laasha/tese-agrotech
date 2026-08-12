import React from 'react';
import SunIcon from '../icons/SunIcon';
import CloudyIcon from '../icons/CloudyIcon';
import RainyIcon from '../icons/RainyIcon';
import SnowyIcon from '../icons/SnowyIcon';
import ThunderstormIcon from '../icons/ThunderstormIcon';

interface WeatherIconProps extends React.SVGProps<SVGSVGElement> {
    weatherCode: number;
}

const WeatherIcon: React.FC<WeatherIconProps> = ({ weatherCode, ...props }) => {
    const getIcon = () => {
        if (weatherCode <= 1) return <SunIcon {...props} />; // Clear, mainly clear
        if (weatherCode <= 3) return <CloudyIcon {...props} />; // Partly cloudy, cloudy
        if ((weatherCode >= 51 && weatherCode <= 67) || (weatherCode >= 80 && weatherCode <= 82)) return <RainyIcon {...props} />; // Drizzle, Rain, Showers
        if ((weatherCode >= 71 && weatherCode <= 77) || (weatherCode >= 85 && weatherCode <= 86)) return <SnowyIcon {...props} />; // Snow, Snow grains, Snow showers
        if (weatherCode >= 95 && weatherCode <= 99) return <ThunderstormIcon {...props} />; // Thunderstorm
        return <CloudyIcon {...props} />; // Default to cloudy for fog, etc.
    };

    return getIcon();
};

export default WeatherIcon;
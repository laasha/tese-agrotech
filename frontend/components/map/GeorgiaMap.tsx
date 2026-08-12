import React from 'react';

interface GeorgiaMapProps {
    selectedValue: string;
    onSelect: (value: string) => void;
}

// New, more geographically accurate map data based on the provided image.
const mapData = {
    regions: [
        { name: 'აფხაზეთი', d: 'M115.8 139.3l-10-21.7-22.1-2.9-19.9 11.2-12.7 22.1-2.9 23.3 11.2 14.8 12 10.5 13.4 1.4 15.6-8.1 12-14.1 3.3-16.3z' },
        { name: 'სამეგრელო-ზემო სვანეთი', d: 'M119.1,123l12-14.1,15.6-8.1,13.4,1.4,20.6,21.3-11.3,14.1,9.4,18.2-21.3,4.3-19.1-14.8-3.6,15.6-19.9-2.9-13.4-12.7-11.2-14.8,2.9-23.3,12-10.5Z' },
        { name: 'რაჭა-ლეჩხუმი და ქვემო სვანეთი', d: 'M168.3 127.9l-20.6-21.3 27.2-2.9 22.8 17.6 3.6 22.8-19.1 14.8-21.3 4.3z' },
        { name: 'იმერეთი', d: 'M168.3 127.9 l21.3 -4.3 19.1 14.8 19.9 5.8 19.1 27.9 2.1 18.3 -25.1 21.3 -26.4 2.9 -11.2 -10.5 -19.9 -2.9 -3.6-15.6 11.2-10.5 22.1-12.7z'},
        { name: 'გურია', d: 'M141.8 187.5l22.1-12.7,19.9,2.9,0.7,15.6-17.6,12-19.9-0.7-16.3,2.9,11.2-10.5z' },
        { name: 'აჭარა', d: 'M114.3 203.5l16.3-2.9,19.9,0.7,17.6,12-0.7,15.6-14.1,14.1-20.6-2.9-14.8-19.1z' },
        { name: 'სამცხე-ჯავახეთი', d: 'M164 214.9l17.6-12,25.1-21.3,26.4,2.9,10.5,14.1,4.3,19.9-12.7,12.7-33.7,10.5-28.6,3.6-22.8-15.6-1.4-28.6,14.1-14.1,0.7,15.6z' },
        { name: 'შიდა ქართლი', d: 'M229.4 125.7l-19.9-5.8-3.6-22.8,28.6-15.6,30.1-2.1,14.1,19.1,4.3,23.5-16.3,16.3-19.1-2.9-19.1,27.9z' },
        { name: 'მცხეთა-მთიანეთი', d: 'M254.5 85.2l-28.6 15.6,3.6,22.8,22.8-17.6-20.6-21.3,27.2-2.9,31.5-31.4,35.2,2.9,12.7,22.1,4.3,22.1-22.1,18.3-14.1-19.1-30.1,2.1z' },
        { name: 'ქვემო ქართლი', d: 'M250.7 194.5l-2.1-18.3,19.1-27.9,16.3-16.3,22.1-18.3,10.5,19.1,12.7,25.1,2.9,19.9-25.1,12.7-10.5-14.1-26.4,2.9-1.4,28.6,22.8,15.6-12,14.1z' },
        { name: 'კახეთი', d: 'M300.9 180.4l-4.3-22.1-12.7-22.1,22.1-18.3-10.5-19.1,25.1-12.7,34.4,2.9,18.3,14.1,8.8,19.9,2.9,22.1-18.3,21.3-20.6,30.8-22.1,5-29.4-1.4-24.4-19.1,10.5,19.1z' }
    ],
    cities: [
        { name: 'თბილისი', cx: 290, cy: 195, r: 6, labelOffset: { y: -10 } },
        { name: 'ქუთაისი', cx: 190, cy: 168, r: 5, labelOffset: { y: -9 } },
        { name: 'ბათუმი', cx: 120, cy: 228, r: 5, labelOffset: { y: 15, x: 5 } },
        { name: 'რუსთავი', cx: 312, cy: 210, r: 5, labelOffset: { y: 15 } },
        { name: 'სოხუმი', cx: 80, cy: 170, r: 4, labelOffset: { y: -8 } },
    ]
};

const GeorgiaMap: React.FC<GeorgiaMapProps> = ({ selectedValue, onSelect }) => {
    return (
        <svg viewBox="40 50 350 250" className="w-full h-auto rounded-lg bg-gray-50 dark:bg-gray-900/20 border border-gray-200 dark:border-gray-700" aria-label="საქართველოს რუკა">
            <g>
                {mapData.regions.map((region) => (
                    <path
                        key={region.name}
                        d={region.d}
                        onClick={() => onSelect(region.name)}
                        className={`map-region ${selectedValue === region.name ? 'selected' : ''}`}
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(region.name)}
                        aria-label={region.name}
                    >
                        <title>{region.name}</title>
                    </path>
                ))}
            </g>
            <g>
                {mapData.cities.map((city) => (
                    <g
                        key={city.name}
                        onClick={() => onSelect(city.name)}
                        className={`map-city ${selectedValue === city.name ? 'selected' : ''}`}
                        tabIndex={0}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(city.name)}
                        aria-label={city.name}
                    >
                        <title>{city.name}</title>
                        <circle cx={city.cx} cy={city.cy} r={city.r} />
                        <text
                            x={city.cx + (city.labelOffset?.x || 0)}
                            y={city.cy + (city.labelOffset?.y || 0)}
                            className="map-city-label"
                        >
                            {city.name}
                        </text>
                    </g>
                ))}
            </g>
        </svg>
    );
};

export default GeorgiaMap;
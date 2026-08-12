import type { WeatherData, DailyForecast, CurrentWeather } from '../types';
import { LOCATION_COORDINATES } from '../constants';

const WMO_CODE_MAP: { [key: number]: string } = {
    0: 'მოწმენდილი',
    1: 'ძირითადად მოწმენდილი',
    2: 'ნაწილობრივ ღრუბლიანი',
    3: 'ღრუბლიანი',
    45: 'ნისლი',
    48: 'ყინულის ნისლი',
    51: 'მსუბუქი ჟინჟღლი',
    53: 'ჟინჟღლი',
    55: 'ძლიერი ჟინჟღლი',
    56: 'მსუბუქი ყინულოვანი ჟინჟღლი',
    57: 'ძლიერი ყინულოვანი ჟინჟღლი',
    61: 'მსუბუქი წვიმა',
    63: 'წვიმა',
    65: 'ძლიერი წვიმა',
    66: 'მსუბუქი ყინულოვანი წვიმა',
    67: 'ძლიერი ყინულოვანი წვიმა',
    71: 'მსუბუქი თოვა',
    73: 'თოვა',
    75: 'ძლიერი თოვა',
    77: 'თოვლის მარცვლები',
    80: 'მსუბუქი თავსხმა',
    81: 'თავსხმა',
    82: 'ძლიერი თავსხმა',
    85: 'მსუბუქი თოვლჭყაპი',
    86: 'თოვლჭყაპი',
    95: 'ჭექა-ქუხილი',
    96: 'ჭექა-ქუხილი სეტყვით',
    99: 'ძლიერი ჭექა-ქუხილი სეტყვით',
};

const mapWmoCodeToCondition = (code: number): string => {
    return WMO_CODE_MAP[code] || 'უცნობი ამინდი';
};

const fetchWeather = async (lat: number, lon: number): Promise<WeatherData> => {
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error(`Weather API request failed with status ${response.status}`);
        }
        const data = await response.json();

        const current: CurrentWeather = {
            temperature: Math.round(data.current.temperature_2m),
            weatherCode: data.current.weather_code,
            condition: mapWmoCodeToCondition(data.current.weather_code),
        };

        const forecast: DailyForecast[] = data.daily.time.map((date: string, index: number) => ({
            date: date,
            weatherCode: data.daily.weather_code[index],
            condition: mapWmoCodeToCondition(data.daily.weather_code[index]),
            maxTemp: Math.round(data.daily.temperature_2m_max[index]),
            minTemp: Math.round(data.daily.temperature_2m_min[index]),
        }));

        return { current, forecast };

    } catch (error) {
        console.error("Error fetching weather data:", error);
        throw new Error("ამინდის მონაცემების მიღებისას მოხდა შეცდომა.");
    }
};

export const getWeatherByLocation = async (location: string): Promise<WeatherData | null> => {
    if (["სათბური", "ოთახის პირობები"].includes(location)) {
        return null;
    }
    const coords = LOCATION_COORDINATES[location];
    if (!coords) {
        throw new Error("მითითებული ლოკაციის კოორდინატები ვერ მოიძებნა.");
    }
    return fetchWeather(coords.lat, coords.lon);
};

export const getWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData | null> => {
    return fetchWeather(lat, lon);
};
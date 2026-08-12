import React from 'react';
import { List, Map, Crosshair } from 'lucide-react';
import type { FormStateData } from '../../types';
import PlantSelector from '../PlantSelector';
import SearchableSelect from '../SearchableSelect';
import GeorgiaMap from '../map/GeorgiaMap';
import WeatherDisplay from '../weather/WeatherDisplay';
import WeatherAlert from '../weather/WeatherAlert';
import { LOCATIONS } from '../../constants';

interface StepPlantLocationProps {
    formData: FormStateData;
    onFormChange: (data: Partial<FormStateData>) => void;
    errors: { crop?: string; location?: string };
    locationTab: 'list' | 'map';
    setLocationTab: (tab: 'list' | 'map') => void;
    isLocating: boolean;
    handleGetLocation: () => void;
    isWeatherLoading: boolean;
    weatherError: string | null;
    alert: string | null;
    isAlertLoading: boolean;
}

const StepPlantLocation: React.FC<StepPlantLocationProps> = ({
    formData,
    onFormChange,
    errors,
    locationTab,
    setLocationTab,
    isLocating,
    handleGetLocation,
    isWeatherLoading,
    weatherError,
    alert,
    isAlertLoading
}) => {
    return (
        <div className="space-y-8">
            <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <span className="font-bold text-green-600">*</span>
                    <span>აირჩიეთ მცენარე</span>
                </label>
                <PlantSelector
                    value={formData.crop}
                    onChange={(value) => onFormChange({ crop: value })}
                    error={!!errors.crop}
                />
                {errors.crop && <p className="mt-1 text-xs text-red-600">{errors.crop}</p>}
            </div>

            <div>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-2">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        <span className="font-bold text-green-600">*</span>
                        <span>მიუთითეთ ლოკაცია ან გარემო</span>
                    </label>
                    <div className="p-1 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center space-x-1 self-start sm:self-center">
                        {(['list', 'map'] as const).map(tab => (
                            <button key={tab} type="button" onClick={() => setLocationTab(tab)}
                                className={`px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1.5 transition-colors duration-200 ${locationTab === tab ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800/20'}`}>
                                {tab === 'list' ? <List className="w-4 h-4" /> : <Map className="w-4 h-4" />}
                                <span>{tab === 'list' ? 'სიით' : 'რუკაზე'}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="relative">
                    {locationTab === 'list' ? (
                        <div className="relative flex items-center gap-2">
                            <div className="flex-grow">
                                <SearchableSelect options={LOCATIONS} value={formData.location} onChange={(value) => onFormChange({ location: value })} placeholder="ლოკაციის ძებნა..." error={!!errors.location} />
                            </div>
                            <button type="button" onClick={handleGetLocation} disabled={isLocating} className="flex-shrink-0 h-[42px] w-[42px] flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 disabled:opacity-50 disabled:cursor-wait transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500" aria-label="ლოკაციის ავტომატური განსაზღვრა" title="ლოკაციის ავტომატური განსაზღვრა">
                                {isLocating ? <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> : <Crosshair className="w-5 h-5" />}
                            </button>
                        </div>
                    ) : (
                        <GeorgiaMap selectedValue={formData.location} onSelect={(value) => onFormChange({ location: value })} />
                    )}
                </div>
                {errors.location && <div className="mt-1 text-xs text-red-600 dark:text-red-500">{errors.location}</div>}
            </div>

            <WeatherDisplay weatherData={formData.weatherData} isLoading={isWeatherLoading} error={weatherError} />
            <WeatherAlert alertText={alert} isLoading={isAlertLoading} />
        </div>
    );
};

export default StepPlantLocation;

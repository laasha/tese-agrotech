import React, { useState, useMemo, useRef, useEffect } from 'react';
import { PLANT_CATEGORIES, ALL_PLANTS, PLANT_CATEGORY_ICONS } from '../constants';
import { Search, Sprout, ChevronDown } from 'lucide-react';

interface PlantSelectorProps {
    value: string;
    onChange: (value: string) => void;
    error?: boolean;
}

const PlantSelector: React.FC<PlantSelectorProps> = ({ value, onChange, error }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const categories = useMemo(() => ['ყველა', ...Object.keys(PLANT_CATEGORIES)], []);
    const [activeCategory, setActiveCategory] = useState(categories[0]);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => inputRef.current?.focus(), 100);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const filteredPlants = useMemo(() => {
        const sourceList = activeCategory === 'ყველა' ? ALL_PLANTS : PLANT_CATEGORIES[activeCategory];
        if (!searchTerm) {
            return sourceList;
        }
        return ALL_PLANTS.filter(plant =>
            plant.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [activeCategory, searchTerm]);

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
        if (searchTerm && category !== 'ყველა') {
            setSearchTerm('');
        }
    }

    const handlePlantSelect = (plant: string) => {
        onChange(plant);
        setIsOpen(false);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        if (e.target.value) {
            setActiveCategory('ყველა');
        }
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                role="combobox"
                aria-label="აირჩიეთ მცენარე"
                className={`w-full bg-black/20 border text-left rounded-xl py-3 px-4 flex justify-between items-center transition-all duration-300 hover:bg-black/30 focus:ring-1 focus:ring-emerald-400 ${error
                    ? 'border-red-500/50 text-red-200'
                    : 'border-white/10 text-emerald-50'
                    }`}
            >
                <span className={value ? 'text-emerald-50' : 'text-gray-500'}>
                    {value || 'აირჩიეთ მცენარე...'}
                </span>
                <ChevronDown className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <div className={`absolute z-20 w-full mt-2 bg-[#0f172a] border border-gray-700 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ease-out transform origin-top ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
                <div className="p-3 border-b border-gray-700 bg-[#0f172a]">
                    <div className="relative">
                        <Search className="w-4 h-4 text-gray-500 absolute top-1/2 left-3 -translate-y-1/2" />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="მცენარის ძებნა..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            aria-label="მცენარის საძიებო ველი"
                            className="w-full pl-9 pr-2 py-2 border border-gray-700 rounded-lg bg-gray-900/50 text-gray-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-sm"
                        />
                    </div>
                </div>
                <div className="flex items-start h-[320px]">
                    <div className="w-1/3 border-r border-gray-700 py-2 overflow-y-auto h-full bg-black/20" role="group" aria-label="კატეგორიები">
                        {categories.map(category => {
                            const Icon = category === 'ყველა' ? Sprout : PLANT_CATEGORY_ICONS[category];
                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => handleCategoryChange(category)}
                                    className={`w-full text-left text-xs sm:text-sm font-medium flex items-center gap-2 px-3 py-2.5 transition-colors ${activeCategory === category
                                        ? 'text-emerald-400 bg-emerald-900/20 border-l-2 border-emerald-500'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200 border-l-2 border-transparent'
                                        }`}
                                >
                                    {Icon && <Icon className="w-4 h-4 flex-shrink-0 opacity-70" />}
                                    <span className="truncate">{category}</span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="w-2/3 overflow-y-auto p-2 h-full bg-[#0f172a]" role="listbox" aria-label="მცენარეები">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {filteredPlants.map(plant => (
                                <button
                                    key={plant}
                                    type="button"
                                    role="option"
                                    tabIndex={0}
                                    aria-selected={value === plant}
                                    onClick={() => handlePlantSelect(plant)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault();
                                            handlePlantSelect(plant);
                                        }
                                    }}
                                    className={`w-full text-left sm:text-center text-sm font-medium px-3 py-2 rounded-lg transition-all cursor-pointer ${value === plant
                                        ? 'bg-emerald-600 text-white shadow-md'
                                        : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700/50'
                                        }`}
                                >
                                    {plant}
                                </button>
                            ))}
                            {filteredPlants.length === 0 && (
                                <p className="col-span-2 text-center text-sm text-gray-500 p-4">
                                    მცენარე ვერ მოიძებნა.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantSelector;
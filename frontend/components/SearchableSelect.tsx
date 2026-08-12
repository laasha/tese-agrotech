import React, { useState, useRef, useEffect } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';
import SearchIcon from './icons/SearchIcon';

interface SearchableSelectProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    error?: boolean;
}

const SearchableSelect: React.FC<SearchableSelectProps> = ({ options, value, onChange, placeholder, error }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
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
            const timer = setTimeout(() => {
                inputRef.current?.focus();
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelect = (option: string) => {
        onChange(option);
        setSearchTerm('');
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={wrapperRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full bg-black/20 border text-left rounded-xl py-3 px-4 flex justify-between items-center transition-all duration-300 hover:bg-black/30 focus:ring-1 focus:ring-emerald-400 ${error
                    ? 'border-red-500/50 text-red-200'
                    : 'border-white/10 text-emerald-50'
                    }`}
            >
                <span className={value ? 'text-emerald-50' : 'text-gray-500'}>{value || placeholder}</span>
                <ChevronDownIcon className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
                <div className="absolute z-10 w-full mt-2 bg-[#0f172a] border border-gray-700 rounded-xl shadow-2xl max-h-60 overflow-hidden flex flex-col animate-view-enter">
                    <div className="p-2 border-b border-gray-700 sticky top-0 bg-[#0f172a]">
                        <div className="relative">
                            <SearchIcon className="w-4 h-4 text-gray-500 absolute top-1/2 left-3 -translate-y-1/2" />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="ძებნა..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-2 py-2 border border-gray-700 rounded-lg bg-gray-900/50 text-gray-200 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 text-sm"
                            />
                        </div>
                    </div>
                    <ul className="overflow-y-auto custom-scrollbar">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <li
                                    key={option}
                                    onClick={() => handleSelect(option)}
                                    className="px-4 py-2.5 hover:bg-white/5 cursor-pointer text-gray-300 hover:text-white text-sm transition-colors"
                                >
                                    {option}
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-3 text-gray-500 text-sm text-center">ვერ მოიძებნა</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SearchableSelect;
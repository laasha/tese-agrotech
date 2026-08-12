import React, { useState, createContext, useContext, ReactNode } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface AccordionContextType {
    forceOpen?: boolean;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

interface AccordionProps {
    children: ReactNode;
    forceOpen?: boolean;
}

const Accordion: React.FC<AccordionProps> = ({ children, forceOpen = false }) => {
    return (
        <AccordionContext.Provider value={{ forceOpen }}>
            <div className="space-y-4">{children}</div>
        </AccordionContext.Provider>
    );
};

interface AccordionItemProps {
    title: ReactNode;
    icon: ReactNode;
    children: ReactNode;
    defaultOpen?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, icon, children, defaultOpen = false }) => {
    const context = useContext(AccordionContext);
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const isEffectivelyOpen = context?.forceOpen || isOpen;

    return (
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-all duration-300">
            <button
                onClick={() => setIsOpen(!isOpen)}
                disabled={context?.forceOpen}
                className="w-full flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 text-left"
            >
                <div className="flex items-center gap-3 flex-grow">
                    <span className="text-gray-500 dark:text-gray-400">{icon}</span>
                    <div className="font-bold text-lg text-gray-800 dark:text-gray-200 w-full">{title}</div>
                </div>
                <ChevronDownIcon
                    className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform duration-300 flex-shrink-0 ml-2 ${
                        isEffectivelyOpen ? 'rotate-180' : ''
                    }`}
                />
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${
                    isEffectivelyOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Accordion;
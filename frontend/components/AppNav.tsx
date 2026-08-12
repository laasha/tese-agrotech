import React from 'react';
import {
    LayoutGrid,
    ScanLine,
    History,
    CalendarDays,
    GraduationCap,
    UserCircle
} from 'lucide-react';

type AppTab = 'form' | 'history' | 'education' | 'live' | 'profile' | 'calendar';

interface AppNavProps {
    activeTab: AppTab;
    onTabChange: (tab: AppTab) => void;
    historyCount: number;
}

const AppNav: React.FC<AppNavProps> = ({ activeTab, onTabChange, historyCount }) => {
    const tabs = [
        { id: 'form', label: 'მთავარი', icon: <LayoutGrid className="w-6 h-6" /> },
        { id: 'live', label: 'Live', icon: <ScanLine className="w-6 h-6" /> },
        { id: 'history', label: 'ისტორია', icon: <History className="w-6 h-6" />, count: historyCount },
        { id: 'calendar', label: 'გეგმა', icon: <CalendarDays className="w-6 h-6" /> },
        { id: 'education', label: 'სწავლა', icon: <GraduationCap className="w-6 h-6" /> },
        { id: 'profile', label: 'პროფილი', icon: <UserCircle className="w-6 h-6" /> },
    ];

    return (
        <nav className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md pb-[env(safe-area-inset-bottom,0px)]">
            <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-slate-900/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 dark:border-white/10 rounded-full flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                {tabs.map(tab => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id as AppTab)}
                            className={`relative p-2 rounded-full flex flex-col items-center transition-all duration-300 ${isActive
                                    ? 'text-emerald-400 bg-white/10 scale-110 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]'
                                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                                }`}
                            aria-label={tab.label}
                            aria-current={isActive ? 'page' : undefined}
                        >
                            {tab.icon}
                            {tab.id === 'history' && tab.count > 0 && (
                                <span className={`absolute top-1.5 right-1.5 h-2 w-2 rounded-full ${isActive ? 'bg-white' : 'bg-emerald-500'
                                    } shadow-sm`}></span>
                            )}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};

export default AppNav;
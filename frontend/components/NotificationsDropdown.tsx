
import React, { useRef, useEffect } from 'react';
import type { AlertNotification } from '../types';
import BellIcon from './icons/BellIcon';
import TrashIcon from './icons/TrashIcon';

interface NotificationsDropdownProps {
    notifications: AlertNotification[];
    setNotifications: React.Dispatch<React.SetStateAction<AlertNotification[]>>;
    onClose: () => void;
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({ notifications, setNotifications, onClose }) => {
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);
    
    const markAllAsRead = () => {
        const updated = notifications.map(n => ({...n, read: true}));
        setNotifications(updated);
        window.localStorage.setItem('agroAlertNotifications', JSON.stringify(updated));
    };

    const clearAll = () => {
        setNotifications([]);
         window.localStorage.removeItem('agroAlertNotifications');
    };

    return (
        <div
            ref={dropdownRef}
            className="absolute top-14 right-0 w-80 sm:w-96 bg-slate-900/95 dark:bg-slate-900/95 text-slate-100 rounded-2xl shadow-2xl border border-emerald-500/30 backdrop-blur-xl z-50 animate-view-enter overflow-hidden"
        >
            <div className="p-4 flex justify-between items-center border-b border-slate-700/50 bg-slate-800/40">
                <div className="flex items-center gap-2">
                    <BellIcon className="w-5 h-5 text-emerald-400" />
                    <h3 className="font-bold text-base text-slate-100">შეტყობინებები</h3>
                </div>
                {notifications.length > 0 && (
                    <button 
                        onClick={markAllAsRead} 
                        className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-colors"
                    >
                        ყველას წაკითხვა
                    </button>
                )}
            </div>
            
            <div className="max-h-80 overflow-y-auto custom-scrollbar">
                {notifications.length === 0 ? (
                    <div className="text-center py-10 px-4">
                        <BellIcon className="w-12 h-12 text-slate-600 mx-auto opacity-50" />
                        <p className="mt-3 text-sm font-medium text-slate-400">ახალი შეტყობინებები არ არის</p>
                    </div>
                ) : (
                    <ul className="divide-y divide-slate-800">
                        {notifications.map(n => (
                            <li key={n.id} className={`p-4 transition-colors ${!n.read ? 'bg-emerald-950/40 border-l-4 border-emerald-500' : 'hover:bg-slate-800/30'}`}>
                                <p className="text-sm font-normal text-slate-200 leading-relaxed">{n.message}</p>
                                <p className="text-[11px] text-emerald-400/70 mt-1.5 font-medium">{new Date(n.date).toLocaleString('ka-GE', { dateStyle: 'short', timeStyle: 'short' })}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {notifications.length > 0 && (
                 <div className="p-3 border-t border-slate-800 bg-slate-900/60">
                    <button 
                        onClick={clearAll}
                        className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-red-400 hover:bg-red-500/10 py-2 rounded-xl border border-red-500/20 transition-all"
                    >
                        <TrashIcon className="w-3.5 h-3.5" />
                        ყველას წაშლა
                    </button>
                </div>
            )}
        </div>
    );
};

export default NotificationsDropdown;

import React from 'react';
import { Bell, Sun, Moon, WifiOff } from 'lucide-react';
import NotificationsDropdown from './NotificationsDropdown';
import type { AlertNotification } from '../types';
import GlassCard from './ui/GlassCard';
import TeseLogo from './ui/TeseLogo';

interface HeaderProps {
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    notifications: AlertNotification[];
    setNotifications: React.Dispatch<React.SetStateAction<AlertNotification[]>>;
    isOnline?: boolean;
}

const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, notifications, setNotifications, isOnline = true }) => {
    const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <header className="fixed top-4 left-4 right-4 z-50 mx-auto max-w-4xl">
            <GlassCard className="px-4 py-3 flex justify-between items-center !rounded-full !overflow-visible relative">
                <div className="flex items-center gap-3">
                    {/* Logo with Glow Effect */}
                    <div className="relative group cursor-pointer">
                        <div className="absolute -inset-1.5 md:-inset-2 bg-emerald-500 rounded-full opacity-20 group-hover:opacity-60 blur-lg transition duration-500"></div>
                        <div className="tese-logo-container relative" style={{ zIndex: 10 }}>
                            <TeseLogo className="w-full h-full drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        </div>
                    </div>
                    <h1 className="text-xl md:text-3xl font-bold tracking-wide text-white flex items-center gap-1.5 md:gap-2">
                        თესე <span className="text-emerald-400 font-light text-[10px] md:text-sm opacity-80 tracking-normal self-end mb-1">/ Tese</span>
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    {/* Offline Indicator */}
                    {!isOnline && (
                        <div className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30 rounded-full animate-pulse">
                            <WifiOff className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">ხაზგარეშე</span>
                        </div>
                    )}

                    {/* Theme Toggle Button */}
                    <button
                        onClick={onToggleTheme}
                        className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
                        aria-label="თემის შეცვლა"
                    >
                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>

                    {/* Notifications Button */}
                    <div className="relative">
                        <button
                            onClick={() => setIsNotificationsOpen(prev => !prev)}
                            className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
                            aria-label="შეტყობინებები"
                        >
                            <Bell className="w-6 h-6" />
                            {unreadCount > 0 && (
                                <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-md">
                                    {unreadCount}
                                </span>
                            )}
                        </button>
                        {isNotificationsOpen && (
                            <NotificationsDropdown
                                notifications={notifications}
                                setNotifications={setNotifications}
                                onClose={() => setIsNotificationsOpen(false)}
                            />
                        )}
                    </div>
                </div>
            </GlassCard>
        </header>
    );
};

export default Header;
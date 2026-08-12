import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

const NetworkStatus: React.FC = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleStatus = () => setIsOnline(navigator.onLine);
        window.addEventListener('online', handleStatus);
        window.addEventListener('offline', handleStatus);
        return () => {
            window.removeEventListener('online', handleStatus);
            window.removeEventListener('offline', handleStatus);
        };
    }, []);

    const checkConnection = () => {
        setIsOnline(navigator.onLine);
    };

    if (isOnline) return null;

    return (
        <div className="fixed bottom-20 left-4 bg-slate-900/95 text-white px-4 py-2.5 rounded-2xl border border-red-500/50 shadow-2xl flex items-center gap-3 text-xs sm:text-sm z-50 animate-bounce backdrop-blur-xl">
            <div className="flex items-center gap-2 text-red-400 font-semibold">
                <WifiOff className="w-4 h-4" />
                <span>ხაზგარეშე (Offline)</span>
            </div>
            <button
                type="button"
                onClick={checkConnection}
                className="px-2.5 py-1 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-bold rounded-lg border border-red-500/30 transition-colors cursor-pointer"
            >
                შეამოწმეთ
            </button>
        </div>
    );
};

export default NetworkStatus;

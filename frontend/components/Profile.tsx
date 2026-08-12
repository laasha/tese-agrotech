import React from 'react';
import type { Consultation, UserProfile } from '../types';
import UserIcon from './icons/UserIcon';
import { LEVEL_UP_XP_BASE } from '../constants';
import AnalyticsDashboard from './AnalyticsDashboard';

interface ProfileProps {
    profile: UserProfile;
    consultations: Consultation[];
    onLogout?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, consultations, onLogout }) => {
    const { xp, level, badges } = profile;
    const [username, setUsername] = React.useState(() => profile.username || 'ფერმერი');
    const [isEditingName, setIsEditingName] = React.useState(false);
    const [tempName, setTempName] = React.useState(username);
    
    const xpForCurrentLevel = (level - 1) * LEVEL_UP_XP_BASE;
    const xpForNextLevel = level * LEVEL_UP_XP_BASE;
    const xpInCurrentLevel = xp - xpForCurrentLevel;
    const xpNeededForNextLevel = xpForNextLevel - xpForCurrentLevel;
    const progressPercentage = Math.min((xpInCurrentLevel / xpNeededForNextLevel) * 100, 100);

    const handleSaveName = () => {
        if (tempName.trim()) {
            const newName = tempName.trim();
            setUsername(newName);
            profile.username = newName;
            try {
                const stored = localStorage.getItem('tese_user_profile');
                const parsed = stored ? JSON.parse(stored) : {};
                localStorage.setItem('tese_user_profile', JSON.stringify({ ...parsed, username: newName }));
            } catch (e) {
                console.error("Failed to save username to localStorage", e);
            }
        }
        setIsEditingName(false);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                        <UserIcon className="w-7 h-7 text-[#3BAE4A]" />
                        {isEditingName ? (
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={tempName}
                                    onChange={(e) => setTempName(e.target.value)}
                                    className="px-3 py-1 rounded-lg border border-emerald-500 bg-slate-900 text-white text-lg font-bold outline-none"
                                />
                                <button
                                    onClick={handleSaveName}
                                    className="px-3 py-1 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-emerald-400 cursor-pointer"
                                >
                                    შენახვა
                                </button>
                            </div>
                        ) : (
                            <span className="flex items-center gap-2">
                                {username}
                                <button
                                    onClick={() => setIsEditingName(true)}
                                    className="text-xs font-semibold text-emerald-400 hover:underline hover:text-emerald-300 ml-1 cursor-pointer"
                                >
                                    ✏️ შეცვლა
                                </button>
                            </span>
                        )}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">თქვენი აგრო-პროგრესი და მიღწევები.</p>
                </div>
                {onLogout && (
                    <button
                        onClick={onLogout}
                        className="px-4 py-2 text-xs font-bold text-red-500 hover:text-white bg-red-500/10 hover:bg-red-500 rounded-xl transition duration-200 border border-red-500/20 cursor-pointer"
                    >
                        გამოსვლა
                    </button>
                )}
            </div>

            {/* Level and XP Progress */}
            <div className="p-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-gray-600 dark:text-gray-300">დონე {level}</span>
                    <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">{xp} / {xpForNextLevel} XP</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 relative">
                    <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-4 rounded-full transition-all duration-500 ease-out" 
                        style={{ width: `${progressPercentage}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-sm">
                        {Math.round(progressPercentage)}%
                    </span>
                </div>
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
                    შემდეგ დონემდე დაგრჩათ {xpForNextLevel - xp} XP
                </p>
            </div>

            {/* Analytics Dashboard */}
            {consultations.length > 0 && <AnalyticsDashboard consultations={consultations} />}
            
            {/* Badges */}
            <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">ჩემი მიღწევები</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {badges.map(badge => (
                        <div 
                            key={badge.id}
                            className={`p-4 rounded-lg border flex flex-col items-center text-center transition-all duration-300 ${
                                badge.earned 
                                    ? 'bg-green-50 dark:bg-[#3BAE4A]/10 border-green-200 dark:border-[#3BAE4A]/30 shadow-sm'
                                    : 'bg-gray-100 dark:bg-gray-700/50 border-gray-200 dark:border-gray-700 opacity-60'
                            }`}
                            title={badge.description}
                        >
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${badge.earned ? 'bg-green-100 dark:bg-[#3BAE4A]/20' : 'bg-gray-200 dark:bg-gray-600'}`}>
                                <badge.icon className={`w-7 h-7 ${badge.earned ? 'text-[#3BAE4A] dark:text-[#65c372]' : 'text-gray-400 dark:text-gray-500'}`} />
                            </div>
                            <h4 className={`font-bold text-sm ${badge.earned ? 'text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>{badge.name}</h4>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Profile;
import React, { useState } from 'react';
import { login, signup } from '../services/authService';
import GlassCard from './GlassCard';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLoginSuccess: (token: string, user: any) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);
    const [agree, setAgree] = useState(false);

    if (!isOpen) return null;

    const handleForgotPasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            setError('გთხოვთ შეიყვანოთ ელ-ფოსტა.');
            return;
        }
        setError('');
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSuccessMsg('პაროლის აღდგენის ინსტრუქცია გაიგზავნა თქვენს ელ-ფოსტაზე!');
        }, 1000);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isForgotPassword) {
            handleForgotPasswordSubmit(e);
            return;
        }
        if (!isLogin && !agree) {
            setError('გთხოვთ დაეთანხმოთ წესებს და პირობებს.');
            setLoading(false);
            return;
        }
        setError('');
        setSuccessMsg('');
        setLoading(true);

        try {
            let data;
            if (isLogin) {
                data = await login(username, password);
            } else {
                await signup(username, email, password);
                data = await login(username, password);
            }

            localStorage.setItem('token', data.access_token);
            onLoginSuccess(data.access_token, { username });
            onClose();
        } catch (err: any) {
            setError(err.message || 'ავტორიზაციის შეცდომა');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div 
            className="modal-overlay fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-[#020617]/95 backdrop-blur-xl" 
            onClick={onClose}
        >
            <GlassCard 
                className="modal-content w-full max-w-md p-6 sm:p-8 relative border border-emerald-500/20 max-h-[90vh] overflow-y-auto" 
                onClick={(e: React.MouseEvent) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 text-emerald-100/40 hover:text-emerald-400 z-10 p-2 rounded-full hover:bg-emerald-500/10 transition-colors"
                    aria-label="Close"
                >✕</button>

                <h2 className="text-2xl font-bold text-white mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-200 to-teal-100">
                    {isForgotPassword ? 'პაროლის აღდგენა' : (isLogin ? 'შესვლა' : 'რეგისტრაცია')}
                </h2>

                {error && <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-3 rounded-xl mb-6 text-sm animate-shake">{error}</div>}
                {successMsg && <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-3 rounded-xl mb-6 text-sm">{successMsg}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {isForgotPassword ? (
                        <div className="group">
                            <label className="block text-xs font-semibold text-emerald-100/40 uppercase tracking-wider mb-1.5 ml-1">ელ-ფოსტა</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-[#0f172a]/50 border border-white/5 rounded-xl p-3 text-white focus:border-emerald-500/50 focus:bg-[#0f172a] focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                    ) : (
                        <>
                            <div className="group">
                                <label className="block text-xs font-semibold text-emerald-100/40 uppercase tracking-wider mb-1.5 ml-1">მომხმარებელი</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    className="w-full bg-[#0f172a]/50 border border-white/5 rounded-xl p-3 text-white focus:border-emerald-500/50 focus:bg-[#0f172a] focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                                    placeholder="შეიყვანეთ სახელი"
                                    required
                                />
                            </div>

                            {!isLogin && (
                                <div className="group">
                                    <label className="block text-xs font-semibold text-emerald-100/40 uppercase tracking-wider mb-1.5 ml-1">ელ-ფოსტა</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        className="w-full bg-[#0f172a]/50 border border-white/5 rounded-xl p-3 text-white focus:border-emerald-500/50 focus:bg-[#0f172a] focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                                        placeholder="name@example.com"
                                        required
                                    />
                                </div>
                            )}

                            <div className="group">
                                <div className="flex justify-between items-center mb-1.5 ml-1">
                                    <label className="text-xs font-semibold text-emerald-100/40 uppercase tracking-wider">პაროლი</label>
                                    {isLogin && (
                                        <button
                                            type="button"
                                            onClick={() => { setIsForgotPassword(true); setError(''); setSuccessMsg(''); }}
                                            className="text-xs font-medium text-emerald-400 hover:underline cursor-pointer"
                                        >
                                            დაგავიწყდათ პაროლი?
                                        </button>
                                    )}
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full bg-[#0f172a]/50 border border-white/5 rounded-xl p-3 text-white focus:border-emerald-500/50 focus:bg-[#0f172a] focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>

                            {!isLogin && (
                                <div className="flex items-start gap-2.5 mt-2">
                                    <input
                                        type="checkbox"
                                        id="signupTerms"
                                        checked={agree}
                                        onChange={e => setAgree(e.target.checked)}
                                        className="w-4 h-4 rounded border-white/20 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-gray-900 bg-black/20 mt-0.5 cursor-pointer"
                                        required
                                    />
                                    <label htmlFor="signupTerms" className="text-xs text-emerald-100/60 leading-tight cursor-pointer">
                                        ვეთანხმები <a href="#" onClick={e => { e.preventDefault(); alert("სისტემის გამოყენების წესები და პოლიტიკა: ჩვენ ვიცავთ თქვენს კონფიდენციალურობას და არ გადავცემთ თქვენს მონაცემებს მესამე პირებს."); }} className="text-emerald-400 underline hover:text-emerald-300">გამოყენების წესებს და კონფიდენციალურობის პოლიტიკას</a>
                                    </label>
                                </div>
                            )}
                        </>
                    )}

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading || (!isForgotPassword && !isLogin && !agree)}
                            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-900/20 transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    იტვირთება...
                                </span>
                            ) : (isForgotPassword ? 'ინსტრუქციის გაგზავნა' : (isLogin ? 'შესვლა' : 'რეგისტრაცია'))}
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center text-sm">
                    {isForgotPassword ? (
                        <button
                            onClick={() => { setIsForgotPassword(false); setIsLogin(true); setError(''); setSuccessMsg(''); }}
                            className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors underline decoration-emerald-400/30 underline-offset-4 decoration-2 cursor-pointer"
                        >
                            ← ავტორიზაციაზე დაბრუნება
                        </button>
                    ) : (
                        <>
                            <span className="text-emerald-100/40">
                                {isLogin ? 'არ გაქვთ ანგარიში? ' : 'უკვე გაქვთ ანგარიში? '}
                            </span>
                            <button
                                onClick={() => { setIsLogin(!isLogin); setError(''); setSuccessMsg(''); }}
                                className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors underline decoration-emerald-400/30 underline-offset-4 decoration-2 cursor-pointer"
                            >
                                {isLogin ? 'დაარეგისტრირდით' : 'გაიარეთ ავტორიზაცია'}
                            </button>
                        </>
                    )}
                </div>
            </GlassCard>
        </div>
    );
};

export default AuthModal;

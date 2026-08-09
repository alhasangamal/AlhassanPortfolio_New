import { useState, FormEvent, ChangeEvent } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AdminLogin = () => {
    const { t, isRTL } = useLanguage();
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e: FormEvent) => {
        e.preventDefault();
        if (pin === (import.meta.env.VITE_ADMIN_PIN || '')) {
            sessionStorage.setItem('admin_auth', 'true');
            setError('');
            window.location.hash = '#admin-dashboard';
        } else {
            setError(t('admin.incorrectPin'));
            setPin('');
        }
    };

    const handlePinChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPin(e.target.value);
        setError(''); // Clear error when user types
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 px-4" dir={isRTL ? 'rtl' : 'ltr'}>
            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-slate-700">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <ShieldCheck className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.access')}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">{t('admin.enterPin')}</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <input
                            type="password"
                            value={pin}
                            onChange={handlePinChange}
                            className="w-full text-center text-3xl tracking-widest p-4 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 outline-none transition-all"
                            placeholder="••••"
                            maxLength={4}
                            autoFocus
                        />
                        {error && <p className="text-red-500 text-sm text-center mt-2 font-medium">{error}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={pin.length !== 4}
                        className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-primary-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {t('admin.accessDashboard')} <ArrowRight size={20} className={isRTL ? 'rotate-180' : ''} />
                    </button>

                    <div className="text-center">
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.href = window.location.pathname;
                            }}
                            className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                        >
                            {isRTL ? '← ' : '← '}{t('admin.backToHome')}
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminLogin;

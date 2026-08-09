import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

interface ToastProps {
    message: string;
    type: 'success' | 'error';
    isVisible: boolean;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, isVisible, onClose }) => {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-md animate-in fade-in slide-in-from-top-8 duration-500">
            <div className={`relative group p-1 rounded-[1.5rem] bg-gradient-to-r ${type === 'success'
                    ? 'from-green-500/50 to-emerald-500/50'
                    : 'from-red-500/50 to-rose-500/50'
                } shadow-2xl backdrop-blur-xl`}>
                <div className="bg-white/90 dark:bg-secondary-900/90 rounded-[1.4rem] p-4 flex items-center gap-4 border border-white/20">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                        }`}>
                        {type === 'success' ? <CheckCircle size={22} /> : <AlertCircle size={22} />}
                    </div>

                    <p className="flex-grow text-sm font-bold text-secondary-900 dark:text-white leading-tight">
                        {message}
                    </p>

                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-secondary-100 dark:hover:bg-white/10 rounded-lg transition-colors text-secondary-400"
                    >
                        <X size={18} />
                    </button>

                    {/* Progress Bar */}
                    <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-secondary-100 dark:bg-white/5 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${type === 'success' ? 'bg-green-500' : 'bg-red-500'} transition-all duration-[5000ms] ease-linear`}
                            style={{ width: isVisible ? '0%' : '100%' }}
                        />
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes progress {
                    from { width: 100%; }
                    to { width: 0%; }
                }
            `}</style>
        </div>
    );
};

export default Toast;

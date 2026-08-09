import { FC, useEffect, useState } from 'react';
import Logo from './Logo';

const LoadingScreen: FC = () => {
    const [isVisible] = useState(true);

    useEffect(() => {
        // Logic to fade out can be handled by the parent, 
        // but we'll include a local safety as well.
        const timer = setTimeout(() => {
            // This is just a placeholder if not handled by App.tsx
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8fafc] dark:bg-dark-bg transition-opacity duration-1000">
            <div className="relative">
                {/* Advanced Data Grid Background for Loading */}
                <div className="absolute inset-0 w-64 h-64 bg-primary-500/10 blur-[100px] rounded-full animate-pulse" />

                <div className="flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-1000">
                    <Logo size={120} className="relative z-10" />

                    <div className="flex flex-col items-center gap-3">
                        <div className="flex gap-1.5">
                            {[0, 1, 2].map((i) => (
                                <div
                                    key={i}
                                    className="w-2 h-2 rounded-full bg-primary-500 animate-bounce"
                                    style={{ animationDelay: `${i * 0.2}s` }}
                                />
                            ))}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-400 dark:text-secondary-500 ml-1">
                            Initializing Systems
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Progress Indicator */}
            <div className="absolute bottom-12 w-48 h-1 bg-secondary-200 dark:bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary-600 to-accent-cyan animate-[loading_2s_ease-in-out_infinite]" />
            </div>

            <style>{`
                @keyframes loading {
                    0% { transform: translateX(-100%); }
                    50% { transform: translateX(0); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

export default LoadingScreen;

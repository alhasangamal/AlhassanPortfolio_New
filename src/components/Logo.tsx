import { FC } from 'react';

interface LogoProps {
    className?: string;
    size?: number;
}

const Logo: FC<LogoProps> = ({ className = "", size = 48 }) => {
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transform transition-transform duration-700 hover:scale-110"
            >
                <defs>
                    <linearGradient id="premium-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366F1" /> {/* Indigo-500 */}
                        <stop offset="50%" stopColor="#8B5CF6" /> {/* Violet-500 */}
                        <stop offset="100%" stopColor="#06B6D4" /> {/* Cyan-500 */}
                    </linearGradient>

                    <filter id="premium-glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>

                    <mask id="logo-mask">
                        <rect x="0" y="0" width="100" height="100" fill="white" />
                    </mask>
                </defs>

                {/* Rotating External Data Ring */}
                <circle
                    cx="50"
                    cy="50"
                    r="45"
                    stroke="url(#premium-gradient)"
                    strokeWidth="0.5"
                    strokeDasharray="4 8"
                    className="animate-[spin_10s_linear_infinite] opacity-30"
                />

                {/* Main Hexagonal Data-Grid */}
                <path
                    d="M50 8 L86 29 L86 71 L50 92 L14 71 L14 29 Z"
                    stroke="url(#premium-gradient)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray="400"
                    strokeDashoffset="400"
                    className="animate-[draw_4s_ease-in-out_infinite]"
                    filter="url(#premium-glow)"
                />

                {/* Sophisticated Initials Integration (Custom "A" & "G") */}
                <g className="text-secondary-900 dark:text-white" style={{ filter: 'drop-shadow(0 0 4px rgba(99, 102, 241, 0.3))' }}>
                    {/* Stylized "A" */}
                    <path
                        d="M38 68 L50 32 L62 68"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-500"
                    />
                    <path
                        d="M44 56 H56"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />

                    {/* Stylized "G" overlap (Symbolic) */}
                    <path
                        d="M65 45 C65 35 55 28 45 28 C35 28 25 35 25 45 L25 55 C25 65 35 72 45 72 H55 L55 58 H45"
                        stroke="url(#premium-gradient)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="opacity-40"
                    />
                </g>

                {/* Neural Network Nodes (AI Nodes) */}
                <g className="animate-pulse">
                    <circle cx="50" cy="32" r="2.5" fill="#8B5CF6" filter="url(#premium-glow)" />
                    <circle cx="38" cy="68" r="2.5" fill="#6366F1" />
                    <circle cx="62" cy="68" r="2.5" fill="#06B6D4" />
                    <circle cx="50" cy="56" r="1.5" fill="#ffffff" />
                </g>

                {/* Orbital Particles */}
                <circle cx="20" cy="20" r="1" fill="#6366F1" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="80" cy="80" r="1" fill="#06B6D4" className="animate-ping" style={{ animationDuration: '4s' }} />
            </svg>

            {/* Soft Ambient Background Aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/5 to-accent-cyan/5 blur-2xl rounded-full -z-10 animate-pulse" />
        </div>
    );
};

export default Logo;

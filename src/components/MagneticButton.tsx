import { useRef, useState, ReactElement, FC, MouseEvent } from 'react';

interface MagneticButtonProps {
    children: ReactElement;
    strength?: number;
    className?: string;
}

const MagneticButton: FC<MagneticButtonProps> = ({ children, strength = 40, className = "" }) => {
    const buttonRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!buttonRef.current) return;

        const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
        const middleX = left + width / 2;
        const middleY = top + height / 2;

        const clientX = e.clientX;
        const clientY = e.clientY;

        const dx = clientX - middleX;
        const dy = clientY - middleY;

        setPosition({
            x: (dx / width) * strength,
            y: (dy / height) * strength
        });
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
    };

    return (
        <div
            ref={buttonRef}
            className={`inline-block transition-transform duration-300 ease-out ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`
            }}
        >
            {children}
        </div>
    );
};

export default MagneticButton;

import { useEffect, useRef, FC } from 'react';

const AIBackground: FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let particles: Particle[] = [];
        let dataStreams: DataStream[] = [];
        let symbols: FloatingSymbol[] = [];

        const particleCount = 35;
        const connectionDistance = 160;
        const symbolList = ['σ', 'Σ', 'μ', 'π', '∞', 'λ', 'θ', 'Δ', '∫', '≈'];

        class Particle {
            x: number; y: number; vx: number; vy: number; size: number; pulse: number;
            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.size = Math.random() * 2 + 1;
                this.pulse = 0;
            }
            update() {
                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
                this.pulse += 0.05;
            }
            draw() {
                if (!ctx) return;
                const glow = Math.abs(Math.sin(this.pulse)) * 3;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size + glow, 0, Math.PI * 2);
                ctx.fillStyle = document.documentElement.classList.contains('dark')
                    ? `rgba(99, 102, 241, ${0.4 + glow * 0.1})`
                    : `rgba(79, 70, 229, ${0.2 + glow * 0.1})`;
                ctx.fill();
            }
        }

        class DataStream {
            x: number; y: number; speed: number; chars: string[]; opacity: number;
            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.speed = Math.random() * 0.5 + 0.2;
                this.chars = Array.from({ length: 10 }, () => (Math.random() > 0.5 ? '1' : '0'));
                this.opacity = Math.random() * 0.3;
            }
            update() {
                this.y += this.speed;
                if (this.y > canvas!.height) {
                    this.y = -50;
                    this.x = Math.random() * canvas!.width;
                }
            }
            draw() {
                if (!ctx) return;
                ctx.font = '10px monospace';
                ctx.fillStyle = document.documentElement.classList.contains('dark')
                    ? `rgba(99, 102, 241, ${this.opacity})`
                    : `rgba(79, 70, 229, ${this.opacity * 0.5})`;
                this.chars.forEach((char, i) => {
                    ctx.fillText(char, this.x, this.y + (i * 12));
                });
            }
        }

        class FloatingSymbol {
            x: number; y: number; vx: number; vy: number; char: string; opacity: number;
            constructor() {
                this.x = Math.random() * canvas!.width;
                this.y = Math.random() * canvas!.height;
                this.vx = (Math.random() - 0.5) * 0.2;
                this.vy = (Math.random() - 0.5) * 0.2;
                this.char = symbolList[Math.floor(Math.random() * symbolList.length)];
                this.opacity = Math.random() * 0.2 + 0.05;
            }
            update() {
                this.x += this.vx; this.y += this.vy;
                if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
            }
            draw() {
                if (!ctx) return;
                ctx.font = 'italic 16px serif';
                ctx.fillStyle = document.documentElement.classList.contains('dark')
                    ? `rgba(255, 255, 255, ${this.opacity})`
                    : `rgba(0, 0, 0, ${this.opacity * 0.5})`;
                ctx.fillText(this.char, this.x, this.y);
            }
        }

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles = Array.from({ length: particleCount }, () => new Particle());
            dataStreams = Array.from({ length: 15 }, () => new DataStream());
            symbols = Array.from({ length: 10 }, () => new FloatingSymbol());
        };

        const drawConnections = () => {
            const isDark = document.documentElement.classList.contains('dark');
            const time = Date.now() * 0.001;

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        const baseOpacity = 1 - distance / connectionDistance;

                        // Pulse effect along connection
                        const pulse = Math.max(0, Math.sin(time * 2 - distance * 0.02));
                        const opacity = baseOpacity * (0.1 + pulse * 0.15);

                        ctx.strokeStyle = isDark
                            ? `rgba(99, 102, 241, ${opacity})`
                            : `rgba(79, 70, 229, ${opacity * 0.8})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            dataStreams.forEach(s => { s.update(); s.draw(); });
            symbols.forEach(s => { s.update(); s.draw(); });
            particles.forEach(p => { p.update(); p.draw(); });
            drawConnections();
            animationFrameId = requestAnimationFrame(animate);
        };

        const handleResize = () => init();
        window.addEventListener('resize', handleResize);
        init();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[-1] opacity-60 dark:opacity-40"
        />
    );
};

export default AIBackground;

import { useEffect, useRef } from 'react';

export default function CursorGlow() {
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const glow = glowRef.current;
        if (!glow) return;

        let x = 0, y = 0;
        let currentX = 0, currentY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            x = e.clientX;
            y = e.clientY;
        };

        // Smooth follow with requestAnimationFrame
        let rafId: number;
        const animate = () => {
            currentX += (x - currentX) * 0.15;
            currentY += (y - currentY) * 0.15;
            glow.style.transform = `translate(${currentX - 200}px, ${currentY - 200}px)`;
            rafId = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div
            ref={glowRef}
            className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[1] hidden md:block"
            style={{
                background: 'radial-gradient(circle, rgba(168, 85, 247, 0.07) 0%, rgba(96, 165, 250, 0.03) 30%, transparent 70%)',
                willChange: 'transform',
            }}
            aria-hidden="true"
        />
    );
}

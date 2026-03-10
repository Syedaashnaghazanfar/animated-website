import { useMemo } from 'react';

interface Orb {
    id: number;
    size: number;
    x: number;
    y: number;
    duration: number;
    delay: number;
    opacity: number;
    blur: number;
}

export default function AnimatedBackground() {
    const orbs = useMemo<Orb[]>(() => {
        return Array.from({ length: 14 }, (_, i) => ({
            id: i,
            size: 80 + Math.random() * 350,
            x: Math.random() * 100,
            y: Math.random() * 100,
            duration: 15 + Math.random() * 25,
            delay: -(Math.random() * 20),
            opacity: 0.03 + Math.random() * 0.06,
            blur: 40 + Math.random() * 60,
        }));
    }, []);

    return (
        <div
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
        >
            {orbs.map((orb) => (
                <div
                    key={orb.id}
                    className="absolute rounded-full"
                    style={{
                        width: orb.size,
                        height: orb.size,
                        left: `${orb.x}%`,
                        top: `${orb.y}%`,
                        background: `radial-gradient(circle, rgba(168, 85, 247, ${orb.opacity + 0.08}) 0%, rgba(168, 85, 247, ${orb.opacity}) 40%, transparent 70%)`,
                        filter: `blur(${orb.blur}px)`,
                        animation: `orb-float-${orb.id % 4} ${orb.duration}s ease-in-out ${orb.delay}s infinite`,
                        willChange: 'transform',
                    }}
                />
            ))}

            {/* A few brighter, smaller accent orbs */}
            {[
                { x: 15, y: 25, size: 6, delay: 0 },
                { x: 70, y: 15, size: 4, delay: 2 },
                { x: 85, y: 60, size: 5, delay: 4 },
                { x: 30, y: 75, size: 3, delay: 1 },
                { x: 55, y: 45, size: 4, delay: 3 },
                { x: 10, y: 85, size: 5, delay: 5 },
                { x: 90, y: 30, size: 3, delay: 2.5 },
            ].map((dot, i) => (
                <div
                    key={`dot-${i}`}
                    className="absolute rounded-full bg-neon/20"
                    style={{
                        width: dot.size,
                        height: dot.size,
                        left: `${dot.x}%`,
                        top: `${dot.y}%`,
                        boxShadow: '0 0 8px rgba(168, 85, 247, 0.3)',
                        animation: `particle-drift ${8 + i * 2}s ease-in-out ${dot.delay}s infinite`,
                        willChange: 'transform, opacity',
                    }}
                />
            ))}
        </div>
    );
}

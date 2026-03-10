import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KONAMI_CODE = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a',
];

interface Particle {
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
    angle: number;
    velocity: number;
}

export default function KonamiEasterEgg() {
    const [_keySequence, setKeySequence] = useState<string[]>([]);
    const [triggered, setTriggered] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);

    const spawnParticles = useCallback(() => {
        const colors = ['#a855f7', '#60a5fa', '#34d399', '#f472b6', '#fbbf24', '#818cf8'];
        const newParticles: Particle[] = [];

        for (let i = 0; i < 80; i++) {
            newParticles.push({
                id: i,
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: 4 + Math.random() * 8,
                angle: (Math.PI * 2 * i) / 80 + (Math.random() - 0.5) * 0.5,
                velocity: 200 + Math.random() * 400,
            });
        }

        setParticles(newParticles);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            setKeySequence((prev) => {
                const next = [...prev, e.key].slice(-10);

                // Check if matches
                const matches = next.every((key, i) => key === KONAMI_CODE[i]);
                if (matches && next.length === 10) {
                    setTriggered(true);
                    spawnParticles();
                    setTimeout(() => setTriggered(false), 4000);
                    return [];
                }

                // Check if still valid prefix
                const isPrefix = next.every((key, i) => key === KONAMI_CODE[i]);
                if (!isPrefix) return [];

                return next;
            });
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [spawnParticles]);

    return (
        <AnimatePresence>
            {triggered && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[999] pointer-events-none"
                >
                    {/* Flash */}
                    <motion.div
                        initial={{ opacity: 0.6 }}
                        animate={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0 bg-white"
                    />

                    {/* Confetti particles */}
                    {particles.map((p) => (
                        <motion.div
                            key={p.id}
                            initial={{
                                x: p.x,
                                y: p.y,
                                scale: 1,
                                opacity: 1,
                                rotate: 0,
                            }}
                            animate={{
                                x: p.x + Math.cos(p.angle) * p.velocity,
                                y: p.y + Math.sin(p.angle) * p.velocity + 200,
                                scale: 0,
                                opacity: 0,
                                rotate: Math.random() * 720 - 360,
                            }}
                            transition={{
                                duration: 1.5 + Math.random() * 1,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="absolute rounded-sm"
                            style={{
                                width: p.size,
                                height: p.size,
                                backgroundColor: p.color,
                                boxShadow: `0 0 6px ${p.color}`,
                            }}
                        />
                    ))}

                    {/* Secret message */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="glass-card px-8 py-6 text-center pointer-events-auto">
                            <p className="text-2xl font-bold text-clinical mb-2">🎮 Achievement Unlocked!</p>
                            <p className="text-sm text-muted-foreground">
                                You found the secret Konami code.
                            </p>
                            <p className="text-xs font-mono text-neon/50 mt-3">
                                ↑↑↓↓←→←→BA
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

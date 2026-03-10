import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ onComplete }: { onComplete: () => void }) {
    const [phase, setPhase] = useState(0);
    // 0 = initial, 1 = N appears, 2 = full name, 3 = exit

    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase(1), 300),
            setTimeout(() => setPhase(2), 900),
            setTimeout(() => setPhase(3), 1800),
            setTimeout(() => onComplete(), 2400),
        ];
        return () => timers.forEach(clearTimeout);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {phase < 3 && (
                <motion.div
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="fixed inset-0 z-[100] bg-obsidian flex items-center justify-center"
                >
                    {/* Radial pulse */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.15 }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        className="absolute w-[600px] h-[600px] rounded-full"
                        style={{
                            background: 'radial-gradient(circle, rgba(96, 165, 250, 0.3), rgba(168, 85, 247, 0.1), transparent 70%)',
                        }}
                    />

                    <div className="relative flex items-baseline">
                        {/* N — appears first */}
                        <motion.span
                            initial={{ opacity: 0, scale: 0.5, filter: 'blur(16px)' }}
                            animate={
                                phase >= 1
                                    ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
                                    : {}
                            }
                            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            className="text-7xl sm:text-8xl md:text-9xl font-black"
                            style={{
                                color: '#60a5fa',
                                textShadow: '0 0 40px rgba(96, 165, 250, 0.5), 0 0 80px rgba(96, 165, 250, 0.2)',
                            }}
                        >
                            N
                        </motion.span>
                    </div>

                    {/* Full name reveal */}
                    <AnimatePresence>
                        {phase >= 2 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="absolute flex items-baseline"
                            >
                                {['A', 'S', 'H'].map((letter, i) => (
                                    <motion.span
                                        key={letter + i}
                                        initial={{ opacity: 0, x: -15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.08, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                        className="text-6xl sm:text-7xl md:text-8xl font-black text-clinical"
                                    >
                                        {letter}
                                    </motion.span>
                                ))}
                                <motion.span
                                    initial={{ opacity: 1 }}
                                    className="text-7xl sm:text-8xl md:text-9xl font-black"
                                    style={{
                                        color: '#60a5fa',
                                        textShadow: '0 0 40px rgba(96, 165, 250, 0.5)',
                                    }}
                                >
                                    N
                                </motion.span>
                                <motion.span
                                    initial={{ opacity: 0, x: 15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.25, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                    className="text-6xl sm:text-7xl md:text-8xl font-black text-clinical"
                                >
                                    A
                                </motion.span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Loading bar */}
                    <motion.div
                        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-white/[0.06] rounded-full overflow-hidden"
                    >
                        <motion.div
                            initial={{ width: '0%' }}
                            animate={{ width: phase >= 2 ? '100%' : phase >= 1 ? '50%' : '10%' }}
                            transition={{ duration: 0.8, ease: 'easeInOut' }}
                            className="h-full rounded-full"
                            style={{
                                background: 'linear-gradient(90deg, #60a5fa, #a855f7)',
                            }}
                        />
                    </motion.div>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: phase >= 2 ? 0.4 : 0 }}
                        transition={{ delay: 0.3 }}
                        className="absolute bottom-24 text-[10px] font-mono text-muted-foreground tracking-[0.3em]"
                    >
                        INITIALIZING SYSTEMS
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

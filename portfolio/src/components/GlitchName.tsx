import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function GlitchName() {
    const [phase, setPhase] = useState(0);
    // Phase 0: Only N visible
    // Phase 1: A, S, H type in (left of N)
    // Phase 2: Final A types in (right of N)
    // Phase 3: All visible, subtle glow pulse

    useEffect(() => {
        const timers = [
            setTimeout(() => setPhase(1), 600),   // Start typing ASH
            setTimeout(() => setPhase(2), 1800),  // Type final A
            setTimeout(() => setPhase(3), 2400),  // Complete, glow
        ];
        return () => timers.forEach(clearTimeout);
    }, []);

    const typeVariant = {
        hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
        visible: (delay: number) => ({
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: {
                duration: 0.35,
                delay,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            },
        }),
    };

    const cursorBlink: any = {
        opacity: [1, 1, 0, 0],
        transition: {
            duration: 1,
            repeat: Infinity,
            ease: 'linear',
        },
    };

    return (
        <div className="relative flex items-baseline justify-center select-none">
            {/* A */}
            <motion.span
                custom={0}
                variants={typeVariant}
                initial="hidden"
                animate={phase >= 1 ? 'visible' : 'hidden'}
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-clinical tracking-tight"
                style={{ fontFamily: 'var(--font-heading, sans-serif)' }}
            >
                A
            </motion.span>

            {/* S */}
            <motion.span
                custom={0.15}
                variants={typeVariant}
                initial="hidden"
                animate={phase >= 1 ? 'visible' : 'hidden'}
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-clinical tracking-tight"
                style={{ fontFamily: 'var(--font-heading, sans-serif)' }}
            >
                S
            </motion.span>

            {/* H */}
            <motion.span
                custom={0.3}
                variants={typeVariant}
                initial="hidden"
                animate={phase >= 1 ? 'visible' : 'hidden'}
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-clinical tracking-tight"
                style={{ fontFamily: 'var(--font-heading, sans-serif)' }}
            >
                H
            </motion.span>

            {/* N — always visible, blue, slightly bigger */}
            <motion.span
                initial={{ opacity: 0, scale: 0.5, filter: 'blur(12px)' }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                }}
                transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                }}
                className="text-7xl sm:text-8xl md:text-[8.5rem] lg:text-[10rem] font-black tracking-tight relative"
                style={{
                    fontFamily: 'var(--font-heading, sans-serif)',
                    color: '#60a5fa',
                    textShadow: phase >= 3
                        ? '0 0 30px rgba(96, 165, 250, 0.4), 0 0 60px rgba(96, 165, 250, 0.15)'
                        : '0 0 20px rgba(96, 165, 250, 0.3)',
                    lineHeight: 1,
                    transition: 'text-shadow 0.6s ease',
                }}
            >
                N
            </motion.span>

            {/* Final A */}
            <motion.span
                custom={0}
                variants={typeVariant}
                initial="hidden"
                animate={phase >= 2 ? 'visible' : 'hidden'}
                className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-clinical tracking-tight"
                style={{ fontFamily: 'var(--font-heading, sans-serif)' }}
            >
                A
            </motion.span>

            {/* Typing cursor */}
            <AnimatePresence>
                {phase < 3 && (
                    <motion.span
                        animate={cursorBlink}
                        exit={{ opacity: 0, transition: { duration: 0.3 } }}
                        className="inline-block w-[3px] sm:w-1 h-12 sm:h-16 md:h-20 bg-neon/70 ml-1 self-center"
                    />
                )}
            </AnimatePresence>

            {/* Underline accent that reveals after typing */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={
                    phase >= 3
                        ? { scaleX: 1, opacity: 1 }
                        : { scaleX: 0, opacity: 0 }
                }
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-2 sm:-bottom-3 left-0 right-0 h-[2px] origin-left"
                style={{
                    background: 'linear-gradient(90deg, transparent, #60a5fa, rgba(168, 85, 247, 0.6), transparent)',
                }}
            />
        </div>
    );
}

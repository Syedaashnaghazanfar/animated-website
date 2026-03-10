import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import RevealText from '@/components/RevealText';
import { techStack } from '@/data/data';

export default function TechStack() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            setMousePos({ x, y });
        };

        const el = containerRef.current;
        if (el) {
            el.addEventListener('mousemove', handleMouseMove);
            return () => el.removeEventListener('mousemove', handleMouseMove);
        }
    }, []);

    return (
        <section id="stack" className="py-32 relative overflow-hidden">
            <div className="section-container">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-px bg-neon/50" />
                        <span className="text-xs font-mono tracking-[0.3em] text-neon/70 uppercase">
                            03 // The Stack
                        </span>
                    </div>
                    <RevealText
                        text="Technologies"
                        className="text-3xl md:text-4xl font-bold text-clinical"
                    />
                    <p className="text-muted-foreground mt-2 max-w-md">
                        The tools powering the intersection of code and care.
                    </p>
                </motion.div>

                {/* Floating cloud of tech icons */}
                <div
                    ref={containerRef}
                    className="relative min-h-[400px] flex items-center justify-center"
                >
                    {/* Radial glow center */}
                    <div
                        className="absolute w-64 h-64 rounded-full pointer-events-none"
                        style={{
                            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
                            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
                            transition: 'transform 0.3s ease-out',
                        }}
                    />

                    {/* Tech items in cloud layout */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 md:gap-8 relative">
                        {techStack.map((tech, index) => {
                            const floatDelay = index * 0.3;
                            const parallaxX = mousePos.x * (10 + (index % 3) * 5);
                            const parallaxY = mousePos.y * (10 + (index % 4) * 5);

                            return (
                                <motion.div
                                    key={tech.name}
                                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.07,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="group flex flex-col items-center gap-3 cursor-default"
                                    style={{
                                        transform: `translate(${parallaxX}px, ${parallaxY}px)`,
                                        transition: 'transform 0.4s ease-out',
                                        animation: `float 4s ease-in-out ${floatDelay}s infinite`,
                                    }}
                                >
                                    {/* Icon container */}
                                    {/* Icon container */}
                                    <div
                                        className="flex items-center justify-center w-20 h-20 rounded-2xl bg-white/[0.04] border border-white/[0.06] group-hover:border-white/[0.15] group-hover:bg-white/[0.08] transition-all duration-300 text-4xl"
                                        style={{
                                            color: tech.color,
                                            boxShadow: `0 0 25px ${tech.color}15`,
                                        }}
                                    >
                                        {tech.icon}
                                    </div>
                                    <span className="text-xs sm:text-sm font-mono text-muted-foreground group-hover:text-clinical transition-colors duration-300">
                                        {tech.name}
                                    </span>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

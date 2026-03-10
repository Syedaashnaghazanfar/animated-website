import { motion } from 'framer-motion';
import HeroScene from '@/components/HeroScene';
import GlitchName from '@/components/GlitchName';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
    return (
        <section id="nexus" className="relative">
            <HeroScene>
                <div className="flex flex-col items-center justify-center h-full gap-6 px-4">
                    {/* Subtle top label */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex items-center gap-2"
                    >
                        <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
                        <span className="text-xs font-mono tracking-[0.3em] text-neon/70 uppercase">
                            System Active
                        </span>
                    </motion.div>

                    {/* Main Name */}
                    <GlitchName />

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-lg md:text-xl text-muted-foreground text-center max-w-lg font-light"
                    >
                        Bridging Neural Networks and Biological Systems
                    </motion.p>

                    {/* Subtitle roles */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.9 }}
                        className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground/60 font-mono"
                    >
                        <span>AI Developer</span>
                        <span className="w-1 h-1 rounded-full bg-neon/40 hidden sm:block" />
                        <span>Web Developer</span>
                        <span className="w-1 h-1 rounded-full bg-neon/40 hidden sm:block" />
                        <span>Medical Student</span>
                    </motion.div>

                    {/* Scroll down button — covers bottom area */}
                    <motion.a
                        href="#lab"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="absolute bottom-[5px] left-0 right-0 flex items-center justify-center gap-3 py-7 cursor-pointer group z-20"
                        style={{
                            background: 'linear-gradient(transparent, rgba(10, 10, 15, 0.98) 30%)',
                        }}
                    >
                        <div className="flex items-center gap-3 px-6 py-2.5 rounded-full glass-nav hover:border-neon/20 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]">
                            <span className="text-xs font-mono tracking-[0.2em] text-muted-foreground/60 group-hover:text-neon transition-colors duration-300 uppercase">
                                Scroll Down
                            </span>
                            <ChevronDown
                                className="w-4 h-4 text-neon/40 group-hover:text-neon transition-colors duration-300"
                                style={{ animation: 'scroll-hint 2s ease-in-out infinite' }}
                            />
                        </div>
                    </motion.a>
                </div>
            </HeroScene>
        </section>
    );
}

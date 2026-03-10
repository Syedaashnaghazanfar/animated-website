export default function AnimatedDNA() {
    // Generate 12 rungs for the DNA
    const rungs = Array.from({ length: 12 });

    return (
        <div className="relative w-full max-w-sm mx-auto h-48 flex items-center justify-center my-8 md:my-0 md:absolute md:right-12 md:top-1/2 md:-translate-y-1/2 opacity-30 pointer-events-none">
            <div
                className="relative w-16 h-48 sm:w-20 sm:h-56 flex flex-col justify-between"
                style={{ perspective: '400px', transformStyle: 'preserve-3d' }}
            >
                {rungs.map((_, i) => {
                    const delay = i * -0.15;
                    return (
                        <div
                            key={i}
                            className="relative w-full h-1 my-2 flex items-center justify-between"
                            style={{
                                transformStyle: 'preserve-3d',
                                animation: `dna-spin 3s linear infinite`,
                                animationDelay: `${delay}s`
                            }}
                        >
                            {/* Back strand (connector) */}
                            <div
                                className="absolute inset-0 bg-gradient-to-r from-neon/70 to-indigo-500/70"
                                style={{ height: '1px', opacity: 0.3 }}
                            />

                            {/* Left node */}
                            <div
                                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-neon z-10"
                                style={{
                                    animation: `dna-pulse 1.5s ease-in-out infinite alternate`,
                                    animationDelay: `${delay}s`,
                                    boxShadow: '0 0 10px rgba(168, 85, 247, 0.8)'
                                }}
                            />

                            {/* Right node */}
                            <div
                                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-indigo-400 z-10"
                                style={{
                                    animation: `dna-pulse 1.5s ease-in-out infinite alternate`,
                                    animationDelay: `${delay + 0.75}s`,
                                    boxShadow: '0 0 10px rgba(99, 102, 241, 0.8)'
                                }}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function AnimatedBrain() {
    const signals = [
        { tx: '40px', ty: '-30px', delay: '0s' },
        { tx: '-30px', ty: '-50px', delay: '0.4s' },
        { tx: '20px', ty: '60px', delay: '0.8s' },
        { tx: '-40px', ty: '20px', delay: '1.2s' },
        { tx: '10px', ty: '-70px', delay: '1.6s' },
        { tx: '-10px', ty: '40px', delay: '2s' },
    ];

    return (
        <div className="relative w-full max-w-sm mx-auto h-48 flex items-center justify-center my-8 md:my-0 md:absolute md:right-12 md:top-1/2 md:-translate-y-1/2 opacity-30 pointer-events-none">
            <div
                className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center"
            >
                {/* Glow behind brain */}
                <div
                    className="absolute inset-0 rounded-full bg-emerald-500/10 blur-xl"
                    style={{ animation: 'brain-pulse 3s ease-in-out infinite' }}
                />

                {/* Brain outline (Minimalist geometric) */}
                <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-500/30" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M50 15 C 30 15, 15 30, 20 60 C 22 75, 35 85, 45 85 C 48 85, 50 82, 50 82 C 50 82, 52 85, 55 85 C 65 85, 78 75, 80 60 C 85 30, 70 15, 50 15 Z" />
                    <path d="M50 15 V 82" strokeWidth="0.5" strokeDasharray="2 2" />

                    {/* Gyri lines */}
                    <path d="M35 25 C 25 35, 25 50, 30 65" strokeWidth="0.5" />
                    <path d="M65 25 C 75 35, 75 50, 70 65" strokeWidth="0.5" />
                    <path d="M50 35 C 40 40, 35 55, 40 70" strokeWidth="0.5" />
                    <path d="M50 35 C 60 40, 65 55, 60 70" strokeWidth="0.5" />

                    {/* Nodes */}
                    <circle cx="50" cy="15" r="1.5" fill="currentColor" />
                    <circle cx="50" cy="82" r="1.5" fill="currentColor" />
                    <circle cx="20" cy="60" r="1.5" fill="currentColor" />
                    <circle cx="80" cy="60" r="1.5" fill="currentColor" />
                    <circle cx="35" cy="25" r="1.5" fill="currentColor" />
                    <circle cx="65" cy="25" r="1.5" fill="currentColor" />
                </svg>

                {/* Firing signals */}
                {signals.map((sig, i) => (
                    <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-emerald-400"
                        style={{
                            boxShadow: '0 0 10px rgba(52, 211, 153, 0.8), 0 0 20px rgba(52, 211, 153, 0.4)',
                            '--tx': sig.tx,
                            '--ty': sig.ty,
                            animation: `signal-fire 2.5s ease-out infinite`,
                            animationDelay: sig.delay,
                        } as React.CSSProperties}
                    />
                ))}
            </div>
        </div>
    );
}

export default function AnimatedStethoscope() {
    return (
        <div className="relative w-full max-w-sm mx-auto h-48 flex items-center justify-center my-8 md:my-0 md:absolute md:right-12 md:top-1/2 md:-translate-y-1/2 opacity-30 pointer-events-none">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center text-blue-400/50">

                {/* Glow */}
                <div
                    className="absolute inset-0 rounded-full bg-blue-500/10 blur-xl"
                    style={{ animation: 'brain-pulse 4s ease-in-out infinite' }}
                />

                {/* Stethoscope SVG */}
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="currentColor">
                    {/* Earpieces */}
                    <circle cx="35" cy="15" r="3" fill="currentColor" />
                    <circle cx="65" cy="15" r="3" fill="currentColor" />

                    {/* Headset tube */}
                    <path d="M35 15 C 35 40, 20 50, 50 60 C 80 50, 65 40, 65 15" strokeWidth="2" strokeLinecap="round" />

                    {/* Main tube */}
                    <path d="M50 60 V 75" strokeWidth="2" strokeLinecap="round" />

                    {/* Tubing loop */}
                    <path d="M50 75 C 50 95, 75 95, 80 85 C 85 75, 75 60, 55 55" strokeWidth="2" strokeLinecap="round" />
                </svg>

                {/* EKG Heartbeat Line overlaying the loop */}
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" fill="none">
                    <path
                        d="M 50 65 L 55 65 L 60 50 L 65 75 L 70 65 L 75 65 L 80 65"
                        stroke="#60a5fa"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                            strokeDasharray: '200',
                            strokeDashoffset: '200',
                            animation: 'ekg-draw 2.5s ease-in-out infinite',
                            filter: 'drop-shadow(0 0 5px rgba(96, 165, 250, 0.8))'
                        }}
                    />
                </svg>

                {/* Bell / Chestpiece */}
                <div
                    className="absolute rounded-full border-2 border-blue-400 bg-obsidian-light/80 flex items-center justify-center"
                    style={{
                        width: '24px',
                        height: '24px',
                        left: '43px',
                        top: '43px',
                        animation: 'bell-pulse 1s ease-in-out infinite'
                    }}
                >
                    <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                </div>
            </div>
        </div>
    );
}

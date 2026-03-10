import { useState, useEffect, lazy, Suspense } from 'react';

// Lazy load to prevent blocking main thread
const UnicornScene = lazy(() =>
    import('unicornstudio-react').then((mod) => ({ default: mod.UnicornScene }))
);

interface HeroSceneProps {
    children?: React.ReactNode;
}

export default function HeroScene({ children }: HeroSceneProps) {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    const [canLoad, setCanLoad] = useState(false);

    // Device capability check — only run 3D on capable devices
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const isMobile = window.innerWidth < 768;
        const isLowEnd =
            typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2;

        // Check WebGL support
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        const noWebGL = !gl;

        setCanLoad(!isMobile && !isLowEnd && !noWebGL);
    }, []);

    return (
        <div className="relative w-full h-screen overflow-hidden">
            {/* Static gradient fallback — always rendered underneath */}
            <div
                className="absolute inset-0 z-0 transition-opacity duration-700"
                style={{ opacity: loaded && !failed ? 0 : 1 }}
            >
                <div className="absolute inset-0 bg-obsidian" />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(168, 85, 247, 0.12) 0%, transparent 70%)',
                    }}
                />
                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)`,
                        backgroundSize: '60px 60px',
                    }}
                />
            </div>

            {/* UnicornStudio scene — only on capable devices */}
            {canLoad && !failed && (
                <div
                    className="absolute inset-0 z-0"
                    style={{
                        opacity: loaded ? 1 : 0,
                        transition: 'opacity 0.8s ease',
                        pointerEvents: 'none',
                    }}
                >
                    <Suspense fallback={null}>
                        <UnicornScene
                            projectId="GASM5BXibtLldDQDzLY0"
                            scale={0.5}
                            dpi={1}
                            lazyLoad={true}
                            width={window.innerWidth}
                            height={window.innerHeight}
                            onLoad={() => setLoaded(true)}
                            onError={() => setFailed(true)}
                            className="w-full h-full"
                            altText="3D animated background"
                            ariaLabel="Interactive 3D hero background"
                        />
                    </Suspense>
                </div>
            )}

            {/* CSS loading animation while 3D is loading */}
            {canLoad && !loaded && !failed && (
                <div className="absolute inset-0 z-0 flex items-center justify-center">
                    <div className="flex gap-1">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="w-1.5 h-1.5 rounded-full bg-neon/50"
                                style={{
                                    animation: `pulse-sweep 1.4s ease-in-out ${i * 0.2}s infinite`,
                                }}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Content overlay */}
            {children && (
                <div className="relative z-10 h-full">{children}</div>
            )}
        </div>
    );
}

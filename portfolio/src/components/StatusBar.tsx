import { useState, useEffect } from 'react';

export default function StatusBar() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatted = time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    });

    return (
        <div className="fixed top-0 left-0 right-0 z-[60] h-7 flex items-center justify-between px-4 bg-obsidian/90 border-b border-white/[0.04] backdrop-blur-sm">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono text-emerald-400/80">
                    ALL SYSTEMS OPERATIONAL
                </span>
            </div>

            <div className="flex items-center gap-4">
                <span className="text-[10px] font-mono text-muted-foreground/40 hidden sm:block">
                    ASHNA.DEV
                </span>
                <span className="text-[10px] font-mono text-muted-foreground/50 tabular-nums">
                    {formatted}
                </span>
            </div>
        </div>
    );
}

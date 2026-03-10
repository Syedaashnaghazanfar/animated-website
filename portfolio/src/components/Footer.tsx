

export default function Footer() {
    return (
        <footer className="relative py-20 bg-obsidian-light/50 border-t border-neon/15">
            <div className="section-container">
                <div className="flex flex-col items-center md:flex-row md:justify-between gap-4 sm:gap-6">
                    {/* Left */}
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <span className="text-2xl font-black tracking-widest text-clinical">
                            ASHNA
                        </span>
                        <p className="text-sm text-muted-foreground/60 font-mono">
                            Built with caffeine and neural networks.
                        </p>
                    </div>

                    {/* Center — Pulse line */}
                    <div className="hidden md:block flex-1 mx-8">
                        <div className="pulse-line" />
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-6">
                        {[
                            { name: 'GitHub', href: 'https://github.com/Syedaashnaghazanfar' },
                            { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ashna-ghazanfar-b268522b4/' },
                            { name: 'Instagram', href: 'https://www.instagram.com/ashnaghazanfar/' }
                        ].map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm font-mono font-medium text-muted-foreground/50 hover:text-neon transition-colors duration-300 cursor-pointer"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-14 text-center space-y-4">
                    <p className="text-xs font-mono text-muted-foreground/40 font-medium">
                        © {new Date().getFullYear()} ASHNA — All Systems Operational
                    </p>
                    <p className="text-xs font-mono text-muted-foreground/30 flex items-center justify-center gap-1.5 flex-wrap">
                        <span>🎮 Try the secret code:</span>
                        {['↑', '↑', '↓', '↓', '←', '→', '←', '→', 'B', 'A'].map((key, i) => (
                            <kbd
                                key={i}
                                className="px-2 py-1 rounded bg-white/[0.05] border border-neon/10 text-muted-foreground/40 text-[10px] font-bold leading-none"
                            >
                                {key}
                            </kbd>
                        ))}
                    </p>
                </div>
            </div>
        </footer>
    );
}

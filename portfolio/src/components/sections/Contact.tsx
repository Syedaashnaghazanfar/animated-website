import { motion } from 'framer-motion';
import RevealText from '@/components/RevealText';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

export default function Contact() {
    const socials = [
        {
            name: 'GitHub',
            icon: <Github className="w-5 h-5" />,
            href: 'https://github.com/Syedaashnaghazanfar',
            handle: '@Syedaashnaghazanfar',
            color: 'hover:border-white/20 hover:text-white',
        },
        {
            name: 'LinkedIn',
            icon: <Linkedin className="w-5 h-5" />,
            href: 'https://www.linkedin.com/in/ashna-ghazanfar-b268522b4/',
            handle: '/in/ashna',
            color: 'hover:border-blue-400/30 hover:text-blue-400',
        },
        {
            name: 'Instagram',
            icon: <Instagram className="w-5 h-5" />,
            href: 'https://www.instagram.com/ashnaghazanfar/',
            handle: '@ashnaghazanfar',
            color: 'hover:border-pink-400/30 hover:text-pink-400',
        },
        {
            name: 'Email',
            icon: <Mail className="w-5 h-5" />,
            href: 'mailto:ashnaghazanfar@gmail.com',
            handle: 'ashnaghazanfar@gmail.com',
            color: 'hover:border-neon/30 hover:text-neon',
        },
    ];

    return (
        <section id="contact" className="py-32 relative">
            {/* Background accent */}
            <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse, rgba(168, 85, 247, 0.05) 0%, transparent 70%)',
                }}
            />

            <div className="section-container relative">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="w-8 h-px bg-neon/50" />
                        <span className="text-xs font-mono tracking-[0.3em] text-neon/70 uppercase">
                            05 // Contact
                        </span>
                        <div className="w-8 h-px bg-neon/50" />
                    </div>
                    <RevealText
                        text="Get in Touch"
                        className="text-3xl md:text-4xl font-bold text-clinical"
                    />
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                        Got a project in mind? Let's build something at the intersection of AI and medicine.
                    </p>
                </motion.div>

                {/* CTA + Socials */}
                <div className="max-w-2xl mx-auto space-y-8">
                    {/* Big email CTA */}
                    <motion.a
                        href="mailto:ashnaghazanfar@gmail.com"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="block group glass-card p-8 text-center cursor-pointer hover:border-neon/20 transition-all duration-500"
                    >
                        <div className="w-12 h-12 rounded-full bg-neon/10 border border-neon/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-neon/20 group-hover:scale-110 transition-all duration-300">
                            <Mail className="w-5 h-5 text-neon" />
                        </div>
                        <p className="text-lg font-medium text-clinical group-hover:text-neon transition-colors duration-300">
                            ashnaghazanfar@gmail.com
                        </p>
                        <p className="text-xs font-mono text-muted-foreground/50 mt-2">
                            CLICK TO SEND AN EMAIL
                        </p>
                    </motion.a>

                    {/* Social grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {socials.map((social, i) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 + i * 0.08 }}
                                className={`group glass-card p-4 flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 text-muted-foreground ${social.color}`}
                            >
                                <div className="group-hover:scale-110 transition-transform duration-300">
                                    {social.icon}
                                </div>
                                <span className="text-xs font-mono">{social.name}</span>
                                <span className="text-[10px] font-mono text-muted-foreground/40">
                                    {social.handle}
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* Keyboard shortcut hint */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-center"
                    >
                        <p className="text-[10px] font-mono text-muted-foreground/30">
                            Press{' '}
                            <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-muted-foreground/50">
                                Ctrl+K
                            </kbd>{' '}
                            to navigate anywhere
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

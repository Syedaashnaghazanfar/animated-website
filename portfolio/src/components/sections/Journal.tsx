import { motion } from 'framer-motion';
import RevealText from '@/components/RevealText';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { JournalEntry } from '@/data/data';
import { journalEntries } from '@/data/data';
import { Clock, ArrowUpRight } from 'lucide-react';

interface JournalProps {
    onSelectEntry: (id: string) => void;
}

function JournalCard({
    entry,
    index,
    onSelect,
}: {
    entry: JournalEntry;
    index: number;
    onSelect: (id: string) => void;
}) {
    const categoryStyle: Record<string, string> = {
        Research: 'bg-neon/15 text-neon border-neon/20',
        'Case Study': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
        Technical: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{
                duration: 0.5,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
            }}
        >
            <Card
                onClick={() => onSelect(entry.id)}
                className="group glass-card bg-card/40 border-white/[0.06] hover:border-neon/15 transition-all duration-500 cursor-pointer h-full overflow-hidden"
            >
                {/* Top accent line */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-neon/20 to-transparent group-hover:via-neon/40 transition-all duration-500" />

                <CardContent className="p-6 flex flex-col gap-4 h-full relative">
                    {/* Meta row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-mono text-muted-foreground/60">
                                {new Date(entry.date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                })}
                            </span>
                            <Badge
                                variant="outline"
                                className={`text-[10px] font-mono uppercase tracking-wider ${categoryStyle[entry.category]}`}
                            >
                                {entry.category}
                            </Badge>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-semibold text-clinical group-hover:text-neon transition-colors duration-300 leading-snug">
                        {entry.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                        {entry.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-muted-foreground/50">
                            <Clock className="w-3 h-3" />
                            <span className="text-[11px] font-mono">{entry.readTime} read</span>
                        </div>
                        <span className="text-[9px] font-mono text-neon/0 group-hover:text-neon/50 transition-colors duration-300">
                            READ ARTICLE →
                        </span>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function Journal({ onSelectEntry }: JournalProps) {
    return (
        <section id="journal" className="py-32 relative">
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
                            04 // The Journal
                        </span>
                    </div>
                    <RevealText
                        text="Research & Notes"
                        className="text-3xl md:text-4xl font-bold text-clinical"
                    />
                    <p className="text-muted-foreground mt-2 max-w-md">
                        Dispatches from the intersection of artificial and biological intelligence.
                    </p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {journalEntries.map((entry, index) => (
                        <JournalCard
                            key={entry.id}
                            entry={entry}
                            index={index}
                            onSelect={onSelectEntry}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

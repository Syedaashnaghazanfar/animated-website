import { motion } from 'framer-motion';
import type { JournalEntry } from '@/data/data';
import { ArrowLeft, Clock, Calendar, BookOpen, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import AnimatedDNA from './AnimatedDNA';
import AnimatedBrain from './AnimatedBrain';
import AnimatedStethoscope from './AnimatedStethoscope';

interface JournalArticleProps {
    entry: JournalEntry;
    onBack: () => void;
}

export default function JournalArticle({ entry, onBack }: JournalArticleProps) {
    const categoryStyle: Record<string, string> = {
        Research: 'bg-neon/15 text-neon border-neon/20',
        'Case Study': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
        Technical: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian overflow-y-auto"
        >
            {/* Top bar */}
            <div className="sticky top-0 z-10 glass-nav border-b border-white/[0.04]">
                <div className="section-container flex items-center justify-between h-14">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Journal
                    </button>
                    <span className="text-[10px] font-mono text-muted-foreground/40">
                        {entry.readTime} read
                    </span>
                </div>
            </div>

            {/* Cover header */}
            <div
                className={`relative py-14 sm:py-24 bg-gradient-to-br ${entry.coverGradient} border-b border-white/[0.04] overflow-hidden`}
            >
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(168,85,247,0.3) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(168,85,247,0.3) 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />

                {/* Custom Animated Graphics */}
                {entry.id === 'neural-pathology' && <AnimatedDNA />}
                {entry.id === 'llm-clinical' && <AnimatedBrain />}
                {entry.id === 'rag-medical' && <AnimatedStethoscope />}

                <div className="section-container relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                            <Badge
                                variant="outline"
                                className={`text-[10px] font-mono uppercase tracking-wider ${categoryStyle[entry.category]}`}
                            >
                                {entry.category}
                            </Badge>
                            <div className="flex items-center gap-1.5 text-muted-foreground/50 text-xs">
                                <Calendar className="w-3 h-3" />
                                {new Date(entry.date).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric',
                                })}
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground/50 text-xs">
                                <Clock className="w-3 h-3" />
                                {entry.readTime}
                            </div>
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-clinical leading-tight max-w-2xl">
                            {entry.title}
                        </h1>

                        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                            {entry.excerpt}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Article body */}
            <div className="section-container py-16">
                <div className="max-w-2xl mx-auto space-y-10">
                    {/* Content paragraphs */}
                    {entry.content.map((paragraph, i) => (
                        <motion.p
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                            className="text-base text-muted-foreground leading-[1.85] tracking-wide"
                        >
                            {i === 0 && (
                                <span className="text-clinical font-medium">
                                    {paragraph.split('.')[0]}.
                                </span>
                            )}
                            {i === 0 ? paragraph.slice(paragraph.indexOf('.') + 1) : paragraph}
                        </motion.p>
                    ))}

                    {/* Key findings */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="glass-card p-6 mt-12"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Lightbulb className="w-4 h-4 text-neon" />
                            <h3 className="text-sm font-mono text-neon uppercase tracking-wider">
                                Key Findings
                            </h3>
                        </div>
                        <ul className="space-y-3">
                            {entry.keyFindings.map((finding, i) => (
                                <motion.li
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.6 + i * 0.1 }}
                                    className="flex items-start gap-3 text-sm text-muted-foreground"
                                >
                                    <div className="w-5 h-5 rounded-full bg-neon/10 border border-neon/20 flex items-center justify-center shrink-0 mt-0.5">
                                        <span className="text-[10px] font-mono text-neon">{i + 1}</span>
                                    </div>
                                    {finding}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Author */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex items-center gap-4 pt-8 border-t border-white/[0.06]"
                    >
                        <div className="w-10 h-10 rounded-full bg-neon/10 border border-neon/20 flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-neon" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-clinical">ASHNA</p>
                            <p className="text-xs text-muted-foreground">AI Developer · Medical Student</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}

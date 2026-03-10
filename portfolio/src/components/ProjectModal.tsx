import { motion, AnimatePresence } from 'framer-motion';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Project } from '@/data/data';
import { ExternalLink, Github, Activity, Zap, Cpu } from 'lucide-react';

interface ProjectModalProps {
    project: Project | null;
    open: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, open, onClose }: ProjectModalProps) {
    if (!project) return null;

    const categoryColor: Record<string, string> = {
        'AI Agent': 'bg-neon/20 text-neon border-neon/30',
        'Medical-AI': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
        Automation: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    };

    const statusColor: Record<string, string> = {
        OPERATIONAL: 'text-emerald-400',
        LIVE: 'text-emerald-400',
        TRAINING: 'text-amber-400',
        BETA: 'text-blue-400',
        PROTOTYPE: 'text-neon',
    };

    return (
        <Dialog open={open} onOpenChange={() => onClose()}>
            <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[85vh] overflow-y-auto glass-card bg-obsidian-light/95 border-white/[0.08] text-clinical p-0 gap-0 overflow-hidden">
                {/* Gradient header */}
                <div
                    className="relative px-4 sm:px-8 pt-6 sm:pt-8 pb-4 sm:pb-6"
                    style={{
                        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.08), rgba(168, 85, 247, 0.02))',
                    }}
                >
                    <DialogHeader>
                        <div className="flex items-start justify-between mb-3">
                            <Badge
                                variant="outline"
                                className={`text-[10px] font-mono uppercase tracking-wider ${categoryColor[project.category]}`}
                            >
                                {project.category}
                            </Badge>
                            <div className="flex items-center gap-1.5">
                                <div
                                    className={`w-1.5 h-1.5 rounded-full ${project.diagnostics.status === 'OPERATIONAL' || project.diagnostics.status === 'LIVE'
                                        ? 'bg-emerald-400'
                                        : project.diagnostics.status === 'TRAINING'
                                            ? 'bg-amber-400'
                                            : 'bg-neon'
                                        } animate-pulse`}
                                />
                                <span className={`text-[10px] font-mono ${statusColor[project.diagnostics.status]}`}>
                                    {project.diagnostics.status}
                                </span>
                            </div>
                        </div>
                        <DialogTitle className="text-2xl font-bold text-clinical">
                            {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-muted-foreground mt-2 leading-relaxed">
                            {project.longDescription}
                        </DialogDescription>
                    </DialogHeader>
                </div>

                <div className="px-4 sm:px-8 py-4 sm:py-6 space-y-5 sm:space-y-6">
                    {/* Diagnostics panel */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {project.diagnostics.accuracy && (
                            <div className="glass-card p-3 text-center">
                                <Activity className="w-4 h-4 text-neon mx-auto mb-1" />
                                <p className="text-xs font-mono text-muted-foreground">Accuracy</p>
                                <p className="text-sm font-bold text-neon">{project.diagnostics.accuracy}</p>
                            </div>
                        )}
                        {project.diagnostics.latency && (
                            <div className="glass-card p-3 text-center">
                                <Zap className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                                <p className="text-xs font-mono text-muted-foreground">Latency</p>
                                <p className="text-sm font-bold text-emerald-400">{project.diagnostics.latency}</p>
                            </div>
                        )}
                        {project.diagnostics.model && (
                            <div className="glass-card p-3 text-center">
                                <Cpu className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                                <p className="text-xs font-mono text-muted-foreground">Model</p>
                                <p className="text-sm font-bold text-blue-400">{project.diagnostics.model}</p>
                            </div>
                        )}
                    </div>

                    {/* Features */}
                    <div>
                        <h4 className="text-xs font-mono text-neon/70 uppercase tracking-wider mb-3">Key Features</h4>
                        <ul className="space-y-2">
                            <AnimatePresence>
                                {project.features.map((feature, i) => (
                                    <motion.li
                                        key={feature}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                        <div className="w-1 h-1 rounded-full bg-neon/50 mt-2 shrink-0" />
                                        {feature}
                                    </motion.li>
                                ))}
                            </AnimatePresence>
                        </ul>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] text-muted-foreground border border-white/[0.06]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 pt-2">
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] hover:border-neon/20 text-sm text-clinical transition-all duration-300 cursor-pointer"
                        >
                            <Github className="w-4 h-4" />
                            View Source
                        </a>
                        <a
                            href="#"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon/10 hover:bg-neon/20 border border-neon/20 hover:border-neon/40 text-sm text-neon transition-all duration-300 cursor-pointer"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                        </a>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

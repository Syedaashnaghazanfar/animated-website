import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import TiltCard from '@/components/TiltCard';
import type { Project } from '@/data/data';

interface ProjectCardProps {
    project: Project;
    index: number;
    onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);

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
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
            }}
            className={`${project.span === 'wide' ? 'md:col-span-2' : ''}`}
        >
            <TiltCard onClick={() => onSelect(project)} className="h-full">
                <Card
                    className="group relative glass-card bg-card/50 overflow-hidden cursor-pointer h-full border-white/[0.06] hover:border-neon/20 transition-all duration-500"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    {/* Glow effect on hover */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                            background:
                                'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(168, 85, 247, 0.06), transparent 40%)',
                        }}
                    />

                    <CardContent className="p-6 flex flex-col gap-4 h-full relative">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-semibold text-clinical group-hover:text-neon transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <Badge
                                    variant="outline"
                                    className={`w-fit text-[10px] font-mono uppercase tracking-wider ${categoryColor[project.category]}`}
                                >
                                    {project.category}
                                </Badge>
                            </div>

                            {/* Status dot */}
                            <div className="flex items-center gap-1.5">
                                <div
                                    className={`w-1.5 h-1.5 rounded-full ${project.diagnostics.status === 'OPERATIONAL' || project.diagnostics.status === 'LIVE'
                                        ? 'bg-emerald-400'
                                        : project.diagnostics.status === 'TRAINING'
                                            ? 'bg-amber-400'
                                            : 'bg-neon'
                                        } animate-pulse`}
                                />
                                <span className={`text-[10px] font-mono ${statusColor[project.diagnostics.status] || 'text-muted-foreground'}`}>
                                    {project.diagnostics.status}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                            {project.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-muted-foreground border border-white/[0.06]"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Click hint */}
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="h-px flex-1 bg-neon/10" />
                            <span className="text-[9px] font-mono text-neon/50">CLICK TO EXPAND</span>
                            <div className="h-px flex-1 bg-neon/10" />
                        </div>

                        {/* Diagnostic overlay on hover */}
                        <motion.div
                            initial={false}
                            animate={{
                                opacity: isHovered ? 1 : 0,
                                y: isHovered ? 0 : 10,
                            }}
                            transition={{ duration: 0.3 }}
                            className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none"
                            style={{
                                background: 'linear-gradient(transparent, rgba(10, 10, 15, 0.95))',
                            }}
                        >
                            <div className="flex items-center gap-4 font-mono text-[10px]">
                                <div className="pulse-line flex-1 h-px" />
                                {project.diagnostics.accuracy && (
                                    <span className="text-neon">ACC: {project.diagnostics.accuracy}</span>
                                )}
                                {project.diagnostics.latency && (
                                    <span className="text-emerald-400">LAT: {project.diagnostics.latency}</span>
                                )}
                                {project.diagnostics.model && (
                                    <span className="text-muted-foreground">MDL: {project.diagnostics.model}</span>
                                )}
                            </div>
                        </motion.div>
                    </CardContent>
                </Card>
            </TiltCard>
        </motion.div>
    );
}

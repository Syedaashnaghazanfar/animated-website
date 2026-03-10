import { useState } from 'react';
import { motion } from 'framer-motion';
import RevealText from '@/components/RevealText';
import { projects } from '@/data/data';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';
import type { Project } from '@/data/data';

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <section id="lab" className="py-32 relative">
            {/* Section gradient accent */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, transparent 70%)',
                }}
            />

            <div className="section-container relative">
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
                            02 // The Lab
                        </span>
                    </div>
                    <RevealText
                        text="Projects"
                        className="text-3xl md:text-4xl font-bold text-clinical"
                    />
                    <p className="text-muted-foreground mt-2 max-w-md">
                        Where AI meets medicine — experimental systems pushing the boundary.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onSelect={setSelectedProject}
                        />
                    ))}
                </div>
            </div>

            {/* Project Detail Modal */}
            <ProjectModal
                project={selectedProject}
                open={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}

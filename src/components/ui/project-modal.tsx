"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";
import { NeonButton } from "../ui/neon-button";
import { type projects } from "@/lib/data";

interface ProjectModalProps {
    project: typeof projects[0] | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-hidden"
                    >
                        {/* Interactive Background Glows */}
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px] -z-10 animate-pulse-slow delay-1000" />
                        
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-background/80 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden relative shadow-[0_0_80px_rgba(0,0,0,0.5)] flex flex-col backdrop-blur-2xl"
                        >
                            <button
                                onClick={onClose}
                                className="absolute top-5 right-5 p-2.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/5 hover:border-white/20 transition-all z-20 group"
                            >
                                <X size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                            </button>

                            <div className="relative h-56 sm:h-72 w-full overflow-hidden flex items-center justify-center">
                                {/* Dynamic Background for Header */}
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-background to-gray-900" />
                                <div className="absolute inset-0 opacity-20" 
                                     style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="relative z-10 px-6 text-center"
                                >
                                    <h3 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-secondary opacity-20 dark:opacity-10 absolute inset-0 flex items-center justify-center leading-none pointer-events-none select-none">
                                        {project.title}
                                    </h3>
                                    <div className="relative">
                                        <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue to-neon-purple opacity-25 blur-xl" />
                                        <h2 className="relative text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
                                            {project.title}
                                        </h2>
                                    </div>
                                    <p className="text-secondary font-mono tracking-widest text-sm uppercase">{project.subtitle}</p>
                                </motion.div>
                            </div>

                            <div className="p-8 sm:p-10 flex-1 overflow-y-auto">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="mb-8"
                                >
                                    <h4 className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">Project Overview</h4>
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {project.description}
                                    </p>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="mb-10"
                                >
                                    <h4 className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4">Tech Stack</h4>
                                    <div className="flex flex-wrap gap-2.5">
                                        {project.tech.map((tech, idx) => (
                                            <span
                                                key={tech}
                                                className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all cursor-default"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                    className="flex flex-col sm:flex-row gap-4 pt-4"
                                >
                                    <NeonButton variant="primary" className="flex-1 py-4 text-lg h-auto shadow-neon-blue/20" onClick={() => window.open(project.link, '_blank')}>
                                        Live Experience <ExternalLink size={20} className="ml-1" />
                                    </NeonButton>
                                    <NeonButton variant="outline" className="flex-1 py-4 text-lg h-auto" onClick={() => window.open(project.github, '_blank')}>
                                        Source Code <Github size={20} className="ml-1" />
                                    </NeonButton>
                                </motion.div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

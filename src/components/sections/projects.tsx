"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { SectionHeading } from "../ui/section-heading";
import { projects } from "@/lib/data";
import { ProjectModal } from "../ui/project-modal";
import { Folder, ExternalLink } from "lucide-react";

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section id="projects" className="py-20 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Projects" subtitle="Featured Work" />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedProject(project)}
                        >
                            <GlassCard
                                className="group cursor-pointer relative overflow-hidden h-full flex flex-col justify-between"
                                hoverEffect={true}
                            >
                                {/* Decoration */}
                                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <Folder className="text-primary w-8 h-8" />
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm text-neon-purple mb-4">{project.subtitle}</p>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tech.slice(0, 3).map((t) => (
                                            <span key={t} className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded">
                                                {t}
                                            </span>
                                        ))}
                                        {project.tech.length > 3 && (
                                            <span className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded">
                                                +{project.tech.length - 3}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center text-sm font-medium text-muted-foreground group-hover:text-white transition-colors">
                                    View Details <ExternalLink size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
}

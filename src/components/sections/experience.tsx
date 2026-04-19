"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { SectionHeading } from "../ui/section-heading";
import { experience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export function Experience() {
    return (
        <section id="experience" className="py-20 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="Experience" subtitle="My Professional Path" />

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[20px] md:left-1/2 md:-ml-0.5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-neon-blue to-transparent md:block" />

                    <div className="space-y-12">
                        {experience.map((job, index) => (
                            <div key={index} className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>

                                {/* Timeline Dot */}
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    className="absolute left-[20px] md:left-1/2 -ml-[5px] md:-ml-[5px] w-[10px] h-[10px] rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff] z-10 top-6"
                                />

                                <div className="ml-12 md:ml-0 md:w-1/2 group">
                                    <motion.div
                                        initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.2 }}
                                    >
                                        <GlassCard className="p-6 relative group-hover:-translate-y-2 transition-transform duration-300">
                                            <div className="absolute top-6 -left-2 md:left-auto md:right-auto md:group-odd:-left-2 md:group-even:-right-2 w-4 h-4 bg-white/10 rotate-45 backdrop-blur-md border-l border-b border-white/10 hidden md:block" />

                                            <div className="flex flex-col gap-2 mb-4">
                                                <div className="flex items-center justify-between flex-wrap gap-2">
                                                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                                        {job.role}
                                                    </h3>
                                                    <span className="text-xs font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-neon-purple">
                                                        {job.period}
                                                    </span>
                                                </div>
                                                <h4 className="text-base text-muted-foreground font-medium flex items-center gap-2">
                                                    <Briefcase size={14} /> {job.company}
                                                </h4>
                                            </div>

                                            <p className="text-sm text-muted-foreground leading-relaxed">
                                                {job.description}
                                            </p>
                                        </GlassCard>
                                    </motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { SectionHeading } from "../ui/section-heading";
import { education, personalInfo } from "@/lib/data";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-20 relative">
            <div className="container mx-auto px-6">
                <SectionHeading title="About Me" subtitle="My Journey" />

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Bio Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard className="h-full flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/20 blur-[50px] -z-10" />
                            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                <span className="text-primary">Who I Am</span>
                            </h3>
                            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
                                {personalInfo.bio}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                                    <span className="block text-3xl font-bold text-primary mb-1">3+</span>
                                    <span className="text-sm text-muted-foreground">Years Experience <br /> (Academic + Intern)</span>
                                </div>
                                <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center">
                                    <span className="block text-3xl font-bold text-neon-purple mb-1">10+</span>
                                    <span className="text-sm text-muted-foreground">Projects <br /> Completed</span>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Education Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <GraduationCap className="text-neon-purple" /> Education
                        </h3>

                        <div className="space-y-4">
                            {education.map((edu, index) => (
                                <GlassCard key={index} className="p-5" hoverEffect={false}>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="text-xl font-bold text-foreground">{edu.degree}</h4>
                                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full border border-primary/20">
                                            {edu.year}
                                        </span>
                                    </div>
                                    <p className="text-neon-purple font-medium mb-1">{edu.institution}</p>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Award size={16} />
                                        <span>{edu.score}</span>
                                    </div>
                                </GlassCard>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

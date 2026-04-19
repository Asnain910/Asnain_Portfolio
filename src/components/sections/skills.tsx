"use client";

import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { SectionHeading } from "../ui/section-heading";
import { skills } from "@/lib/data";

export function Skills() {
    const categories = Object.keys(skills) as Array<keyof typeof skills>;

    return (
        <section id="skills" className="py-20 relative">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full max-h-[500px] bg-neon-blue/5 blur-[100px] rounded-full -z-10" />

            <div className="container mx-auto px-6">
                <SectionHeading title="Technical Arsenal" subtitle="Skills & Technologies" />

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard className="h-full">
                                <h3 className="text-xl font-bold mb-6 text-primary border-b border-gray-200 dark:border-white/10 pb-2">
                                    {category}
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {skills[category].map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 bg-white/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg text-sm hover:border-neon-purple/50 hover:bg-neon-purple/10 hover:text-foreground dark:hover:text-white transition-all duration-300 cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

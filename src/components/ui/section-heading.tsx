"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
    return (
        <div className={cn("text-center mb-16", className)}>
            {subtitle && (
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block"
                >
                    {subtitle}
                </motion.span>
            )}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60 relative inline-block"
            >
                {title}
                <span className="absolute -bottom-4 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full blur-[2px]" />
            </motion.h2>
        </div >
    );
}

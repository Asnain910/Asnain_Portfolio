"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export function GlassCard({ children, className, hoverEffect = true, ...props }: GlassCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
                "glass-card p-6 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl",
                hoverEffect && "hover:border-neon-blue/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}

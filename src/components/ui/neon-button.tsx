"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline";
    className?: string;
    isLoading?: boolean;
}

export function NeonButton({
    children,
    variant = "primary",
    className,
    isLoading,
    ...props
}: NeonButtonProps) {
    const variants = {
        primary: "bg-primary text-primary-foreground hover:shadow-[0_0_20px_rgba(0,243,255,0.4)] border border-transparent",
        secondary: "bg-secondary text-secondary-foreground hover:shadow-[0_0_20px_#bc13fe] border border-transparent",
        outline: "bg-transparent text-primary border border-primary hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,243,255,0.4)]",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative px-6 py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2",
                variants[variant],
                className
            )}
            disabled={isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </motion.button>
    );
}

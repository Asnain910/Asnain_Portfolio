"use client";

import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { NeonButton } from "../ui/neon-button";
import { ArrowRight, Download } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-neon-purple/20 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px] animate-pulse-slow delay-1000" />
            </div>

            <div className="container px-6 z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple opacity-30 blur-lg animate-glow" />
                    <h2 className="relative text-base md:text-lg font-bold text-primary uppercase tracking-widest mb-4 border border-primary/50 bg-background/50 backdrop-blur-md py-2 px-6 rounded-full inline-block shadow-lg">
                        Welcome to my Portfolio
                    </h2>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-bold mb-6 tracking-tight"
                >
                    Hi, I am <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-secondary text-glow">
                        Asnain Siddiqui
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-xl md:text-3xl font-medium text-muted-foreground mb-8 h-[40px]"
                >
                    <Typewriter
                        options={{
                            strings: [
                                "Software Developer",
                                "UI/UX Enthusiast",
                                "Tech Innovator",
                                "Problem Solver",
                            ],
                            autoStart: true,
                            loop: true,
                            cursor: "_",
                        }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <NeonButton variant="primary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                        View Projects <ArrowRight className="w-4 h-4" />
                    </NeonButton>
                    <NeonButton
                        variant="outline"
                        onClick={() => {
                            const link = document.createElement("a");
                            link.href = "/Asnain_Z_Siddiqui_Resume.pdf";
                            link.download = "Asnain_Siddiqui_Resume.pdf";
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                    >
                        Download Resume <Download className="w-4 h-4" />
                    </NeonButton>
                </motion.div>
            </div>

            {/* Floating 3D-like Elements (CSS Only for Performance) */}
            <motion.div
                animate={{ y: [-20, 20, -20] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 left-[10%] w-16 h-16 border-2 border-neon-blue/30 rounded-full hidden md:block"
            />
            <motion.div
                animate={{ y: [20, -20, 20] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-1/4 right-[15%] w-24 h-24 border-2 border-neon-purple/30 rounded-full hidden md:block"
            />
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-1/2 right-[5%] w-12 h-12 border border-white/10 rotate-45 hidden md:block"
            />
        </section>
    );
}

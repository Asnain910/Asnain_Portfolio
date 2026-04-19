"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "../ui/glass-card";
import { SectionHeading } from "../ui/section-heading";
import { NeonButton } from "../ui/neon-button";
import { personalInfo } from "@/lib/data";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export function Contact() {
    const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState("submitting");
        // Simulate submission
        setTimeout(() => {
            setFormState("success");
            setTimeout(() => setFormState("idle"), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="py-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-blue/10 blur-[120px] rounded-full -z-10" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-purple/10 blur-[120px] rounded-full -z-10" />

            <div className="container mx-auto px-6">
                <SectionHeading title="Get In Touch" subtitle="Let's Connect" />

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-3xl font-bold mb-4">Let's Work Together</h3>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>
                        </div>

                        <div className="space-y-6">
                            <GlassCard className="flex items-center gap-4 p-4" hoverEffect={true}>
                                <div className="p-3 rounded-full bg-primary/10 text-primary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Email Me</p>
                                    <a href={`mailto:${personalInfo.email}`} className="text-lg font-bold hover:text-primary transition-colors">
                                        {personalInfo.email}
                                    </a>
                                </div>
                            </GlassCard>

                            <GlassCard className="flex items-center gap-4 p-4" hoverEffect={true}>
                                <div className="p-3 rounded-full bg-neon-purple/10 text-neon-purple">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Call Me</p>
                                    <a href={`tel:${personalInfo.phone}`} className="text-lg font-bold hover:text-neon-purple transition-colors">
                                        {personalInfo.phone}
                                    </a>
                                </div>
                            </GlassCard>

                            <GlassCard className="flex items-center gap-4 p-4" hoverEffect={true}>
                                <div className="p-3 rounded-full bg-foreground/10 text-foreground">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Location</p>
                                    <p className="text-lg font-bold">
                                        {personalInfo.location}
                                    </p>
                                </div>
                            </GlassCard>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <GlassCard className="p-8">
                            {formState === "success" ? (
                                <div className="h-[400px] flex flex-col items-center justify-center text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="w-20 h-20 bg-neon-green/20 text-neon-green rounded-full flex items-center justify-center mb-6"
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                    <p className="text-muted-foreground">I'll get back to you as soon as possible.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium ml-1">Name</label>
                                        <input
                                            id="name"
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-black/10 dark:border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            required
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-black/10 dark:border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={4}
                                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-black/10 dark:border-white/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none placeholder:text-muted-foreground"
                                            placeholder="Your message here..."
                                        />
                                    </div>
                                    <NeonButton
                                        type="submit"
                                        className="w-full"
                                        isLoading={formState === "submitting"}
                                        disabled={formState === "submitting"}
                                    >
                                        Send Message <Send className="w-4 h-4" />
                                    </NeonButton>
                                </form>
                            )}
                        </GlassCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

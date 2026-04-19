import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full py-8 mt-20 border-t border-white/10 bg-black/20 backdrop-blur-md">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Asnain Siddiqui. All rights reserved.
                </div>

                <div className="flex items-center gap-6">
                    <Link href="https://github.com/Asnain910" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <Github size={20} />
                    </Link>
                    <Link href="https://www.linkedin.com/in/asnain-siddiqui" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
                        <Linkedin size={20} />
                    </Link>
                    <Link href="mailto:asnainsiddiqui910@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                        <Mail size={20} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}

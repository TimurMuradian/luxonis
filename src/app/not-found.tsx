"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0d0624]/50 to-black pointer-events-none" />
            <div className="absolute inset-0 bg-[#1a0d3a] mix-blend-overlay opacity-30" />

            <div className="relative z-10 px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-[12rem] md:text-[18rem] font-bold leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 select-none">
                        404
                    </h1>

                    <div className="mt-[-2rem] space-y-6">
                        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-tight">
                            Page Not Found
                        </h2>

                        <p className="text-lg md:text-xl text-white/50 max-w-lg mx-auto font-light leading-relaxed">
                            The vision AI system couldn't find the coordinates you're looking for.
                            It might have been moved or deleted.
                        </p>

                        <div className="pt-10">
                            <Link
                                href="/"
                                className="inline-block px-10 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300 uppercase tracking-widest text-sm"
                            >
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
"use client";

import { motion } from "framer-motion";

import type { Variants } from "framer-motion";


export default function HeroSection() {

    const title = "Luxonis OAK 4 D";

    const subtitle = "The world’s first fully self-contained AI vision platform. Compute, perception, and cloud management unified into a single system — bringing physical-world AI fully to the edge.";

    const wordVariants: Variants = {
        hidden: {
            opacity: 0,
            filter: "blur(12px)",
            y: 25
        },
        visible: (custom: number) => ({
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                delay: custom * 0.12,
                duration: 0.7,
                ease: [0.25, 0.46, 0.45, 0.94]
            }
        })
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 1.2
            }
        }
    };


    return (
        <section className="relative h-screen w-full overflow-hidden bg-black isolate" id="hero">
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
                poster="/images/hero-section/poster.webp"
            >
                <source src="/videos/hero-section/hero-oak4series-mini-v2.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/80 z-10" />
            <div className="relative z-20 flex h-full flex-col justify-end items-center pb-16 md:pb-24 px-6 text-center text-white">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-5xl space-y-12 md:space-y-20"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                        {title.split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={wordVariants}
                                className="inline-block mx-2 last:mx-0"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                    <p className="text-lg md:text-2xl lg:text-3xl font-light leading-relaxed opacity-90 max-w-4xl">
                        {subtitle.split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i + title.split(" ").length + 5}
                                variants={wordVariants}
                                className="inline-block mx-1 last:mx-0"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
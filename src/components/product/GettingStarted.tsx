"use client";

import { useRef } from "react";

import { startSteps } from "@/lib/data";

import Image from "next/image";
import { motion, useScroll, useTransform, Variants } from "framer-motion";


export default function GettingStarted() {

    const containerRef = useRef<HTMLDivElement>(null);

    const title = "Getting Started";

    const subtitle = "Step-by-step guide to set up your OAK camera";

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const letterVariants: Variants = {
        hidden: { opacity: 0, filter: "blur(8px)", y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: {
                delay: i * 0.04,
                duration: 0.6,
                ease: "easeOut",
            },
        }),
    };

    return (
        <section
            id="getting-started"
            ref={containerRef}
            className="relative h-[600vh] bg-black"
        >
            <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-start overflow-hidden pt-24 md:pt-32">
                <div className="text-center mb-16 md:mb-10 px-8 z-10">
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">
                        {title.split("").map((char, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                variants={letterVariants}
                                className="inline-block"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </h2>
                    <p className="mt-6 text-xl md:text-2xl font-light text-white/70 max-w-4xl mx-auto">
                        
                        {subtitle.split("").map((char, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                initial="hidden"
                                whileInView="visible"
                                variants={letterVariants}
                                className="inline-block"
                            >
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}

                    </p>
                </div>
                <div className="relative w-full max-w-6xl px-6 h-[500px] md:h-[450px]">

                    {startSteps.map((step, index) => {
                        const isLast = index === startSteps.length - 1;
                        const start = index / startSteps.length;
                        const end = (index + 1) / startSteps.length;

                        const cardProgress = useTransform(scrollYProgress, [start, end], [0, 1]);

                        const parkedY = index * 25;
                        const y = useTransform(cardProgress, [0, 1], ["80vh", `${parkedY}px`]);

                        const scale = useTransform(cardProgress, [0, 0.5, 1], [0.9, 1, 0.96]);
                        const opacity = useTransform(cardProgress, [0, 0.2, 1], [0, 1, 1]);

                        const contentOpacity = useTransform(
                            cardProgress,
                            [0, 0.85, 1],
                            [1, 1, isLast ? 1 : 0]
                        );

                        return (
                            <motion.div
                                key={step.id}
                                style={{
                                    y,
                                    scale,
                                    opacity,
                                    zIndex: index,
                                }}
                                className="absolute inset-0 flex items-start justify-center"
                            >
                                <div className="w-full bg-[#0f0f0f] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden backdrop-blur-2xl">
                                    <div className="p-8 md:p-12">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                                            <div className="flex flex-col items-start text-left">
                                                <div className="flex items-center gap-4 mb-6">
                                                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-lg font-bold text-primary">
                                                        {step.id}
                                                    </div>
                                                    <h3 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
                                                        {step.title}
                                                    </h3>
                                                </div>

                                                <motion.p
                                                    style={{ opacity: contentOpacity }}
                                                    className="text-base md:text-lg text-white/60 leading-relaxed max-w-md"
                                                >
                                                    {step.description}
                                                </motion.p>
                                            </div>
                                            <motion.div
                                                style={{ opacity: contentOpacity }}
                                                className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/5 bg-black/40 shadow-inner"
                                            >
                                                <Image
                                                    src={step.image}
                                                    alt={step.title}
                                                    fill
                                                    className="object-cover"
                                                    priority
                                                />
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
"use client";

import { useRef } from "react";

import { useCases } from "@/lib/data";

import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";


export default function WhereToUse() {

    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 60,
        damping: 25,
    });

    const sectionHeight = useCases.length * 140;

    return (
        <section
            ref={containerRef}
            className="relative bg-gradient-to-b from-black via-[#0d0624] to-[#1a0d3a]"
            style={{ height: `${sectionHeight}vh` }}
        >
            <div id="where-to-use"
                className="sticky top-0 h-screen overflow-hidden">

                <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none px-6">
                    <div className="text-center max-w-6xl">
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.9 }}

                            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-2xl"
                        >
                            Where To Use
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 0.9, y: 0 }}
                            transition={{ duration: 0.9, delay: 0.3 }}

                            className="mt-8 text-lg md:text-xl lg:text-2xl font-light text-white/80 max-w-4xl mx-auto"
                        >
                            OAK 4 D powers real-world edge AI across industries — from precision agriculture to smart cities.
                        </motion.p>
                    </div>
                </div>

                <div className="absolute inset-0 z-10">
                    {useCases.map((item, index) => {
                        const isLeft = index % 2 === 0;

                        const start = index / useCases.length;
                        const end = start + 0.25;

                        const progress = useTransform(
                            smoothProgress,
                            [start, end],
                            [0, 1]
                        );

                        const y = useTransform(
                            progress,
                            [0, 0.5, 1],
                            ["100vh", "0vh", "-100vh"]
                        );

                        return (
                            <motion.div
                                key={item.title}
                                className={`absolute top-1/2 -translate-y-1/2 w-full md:w-[46%] px-6 ${isLeft ? "left-0" : "right-0"
                                    }`}
                                style={{
                                    y
                                }}
                            >
                                <div className="pointer-events-auto">
                                    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl p-8 md:p-10">
                                        <div className="relative flex flex-col gap-6">
                                            <div className="rounded-2xl overflow-hidden border border-white/5">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    width={700}
                                                    height={500}
                                                    className="w-full h-[220px] object-cover"
                                                    priority
                                                />
                                            </div>

                                            <div className="space-y-3">
                                                <h3 className="text-2xl md:text-3xl font-bold text-white">
                                                    {item.title}
                                                </h3>
                                                <p className="text-base md:text-lg text-white/70 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            </div>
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

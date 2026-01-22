"use client";

import { useRef } from "react";

import { whyChooseReasons } from "@/lib/data";

import { motion, useScroll, useTransform, Variants } from "framer-motion";


export default function WhyChoose() {

    const sectionRef = useRef<HTMLDivElement>(null);

    const title = "Why Choose OAK 4 D";
    
    const subtitle = "Engineered for performance, built for reliability, designed for the future.";

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.2]);
    const bgOpacity = 1;


    const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.35], [0, 1, 1, 0]);
    const titleBlur = useTransform(scrollYProgress, [0, 0.1, 0.25, 0.35], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);
    const titleScale = useTransform(scrollYProgress, [0.1, 0.25], [1, 1.05]);

    const cardsStart = 0.4;

    const letterVariants: Variants = {
        hidden: { opacity: 0, filter: "blur(8px)", y: 20 },
        visible: (i: number) => ({
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            transition: { delay: i * 0.03, duration: 0.8, ease: "easeOut" },
        }),
    };

    return (
        <section
            id="why-choose"
            ref={sectionRef}
            className="relative h-[700vh]"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
                <motion.div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/why-choose/hero-home.webp')",
                        scale: bgScale,
                        opacity: bgOpacity
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black  via-transparent to-[#1a0d3a]" />
                <div className="absolute inset-0 bg-[#1a0d3a] mix-blend-overlay" />
            </div>

            <motion.div
                className="sticky top-0 h-screen w-[90vw] flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
                style={{
                    opacity: titleOpacity,
                    filter: titleBlur,
                    scale: titleScale
                }}
            >
                <h2 className="text-5xl md:text-6xl lg:text-9xl font-bold tracking-tight text-white">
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
            </motion.div>

            <div className="hidden md:flex sticky top-0 h-screen w-full items-center justify-center z-20 pointer-events-none">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-[95vw] h-[75vh] md:h-[80vh] pointer-events-auto">
                    {whyChooseReasons.map((reason, index) => {
                        const cardEntryStart = cardsStart + (index * 0.05);
                        const cardEntryEnd = cardEntryStart + 0.3;

                        const y = useTransform(scrollYProgress, [cardEntryStart, cardEntryEnd], ["100vh", "0vh"]);
                        const opacity = useTransform(scrollYProgress, [cardEntryStart, cardEntryStart + 0.05], [0, 1]);
                        const scale = useTransform(scrollYProgress, [cardEntryStart, cardEntryEnd], [0.8, 1]);

                        return (
                            <motion.div
                                key={reason.id}
                                style={{ y, opacity, scale }}
                                className="relative flex flex-col items-center justify-between p-8 rounded-[2rem] border border-white/10 bg-black/20 backdrop-blur-3xl group hover:bg-white/5 transition-colors duration-700 overflow-hidden"
                            >
                                <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-white/40 tracking-[0.2em] font-mono">
                                    {reason.id}
                                </div>

                                <div className="text-center space-y-10">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter leading-none">
                                        {reason.title}
                                    </h3>

                                    <div className="relative w-20 h-20 mx-auto">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/40 to-transparent" />
                                            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent absolute" />
                                            <motion.div
                                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                                transition={{ duration: 4, repeat: Infinity }}
                                                className="w-10 h-10 rounded-full border border-white/20 blur-md absolute"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm text-white/40 text-center leading-relaxed font-light">
                                    {reason.description}
                                </p>

                                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/0 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
            <div className="md:hidden relative z-20 px-6 py-24 space-y-8">
                {whyChooseReasons.map((reason, index) => (
                    <motion.div
                        key={reason.id}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{
                            duration: 0.6,
                            ease: "easeOut",
                            delay: index * 0.05
                        }}
                        className="flex flex-col items-center justify-between gap-20 p-8 rounded-[2rem] border border-white/10 bg-black/30 backdrop-blur-3xl"
                    >
                        <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] text-white/40 tracking-[0.2em] font-mono">
                            {reason.id}
                        </div>

                        <div className="text-center space-y-10">
                            <h3 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-tighter leading-none">
                                {reason.title}
                            </h3>

                            <div className="relative w-20 h-20 mx-auto">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white/40 to-transparent" />
                                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/40 to-transparent absolute" />
                                    <motion.div
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="w-10 h-10 rounded-full border border-white/20 blur-md absolute"
                                    />
                                </div>
                            </div>
                        </div>

                        <p className="text-sm text-white/40 text-center leading-relaxed font-light">
                            {reason.description}
                        </p>

                        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/0 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
"use client";

import { useState, useEffect, useCallback, useRef } from "react";

import { cn } from "@/lib/utils";
import { features } from "@/lib/data";

import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, Variants, useInView } from "framer-motion";


export default function KeyFeatures() {

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "center",
        dragFree: false,
        containScroll: "trimSnaps",
    });

    const [selectedIndex, setSelectedIndex] = useState(0);

    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    const textRef = useRef<HTMLDivElement | null>(null);

    const isTextInView = useInView(textRef, {
        once: true,
    });

    const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
    const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;

        const syncVideos = () => {
            const currentIndex = emblaApi.selectedScrollSnap();
            setSelectedIndex(currentIndex);

            videoRefs.current.forEach((video, idx) => {
                if (!video) return;
                if (idx === currentIndex) {
                    video.muted = true;
                    video.play().catch(() => console.log("Playback blocked"));
                } else {
                    video.pause();
                    video.currentTime = 0;
                }
            });
        };

        emblaApi.on("select", syncVideos);
        emblaApi.on("reInit", syncVideos);

        return () => {
            emblaApi.off("select", syncVideos);
            emblaApi.off("reInit", syncVideos);
        };
    }, [emblaApi]);


    useEffect(() => {
        const firstVideo = videoRefs.current[0];
        if (firstVideo) {
            firstVideo.muted = true;
            firstVideo.play().catch(() => console.log("First play blocked"));
        }
    }, []);

    const title = "Key Features";
    const subtitle = "The most advanced edge AI depth camera from Luxonis";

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

    const typingLetterVariants: Variants = {
        hidden: { opacity: 0 },
        visible: (i: number) => ({
            opacity: 1,
            transition: {
                delay: i * 0.035,
                duration: 0,
            },
        }),
    };

    return (
        <section id="key-features" className="relative bg-black md:pt-[400px] pb-[300px] pt-40 md:pb-60 overflow-hidden w-full">
            <div className="text-center mb-40 px-8">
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

            <div className="relative max-w-[95rem] mx-auto px-6">
                <div className="overflow-hidden" ref={emblaRef}>
                    <div className="flex">
                        {features.map((feature, index) => {
                            const isCenter = selectedIndex === index;

                            return (
                                <div
                                    key={feature.title}
                                    className="min-w-0 flex-shrink-0 flex-grow-0 basis-full md:basis-1/2 px-6 pb-16"
                                >
                                    <div className="relative rounded-3xl overflow-hidden">
                                        <motion.div
                                            className={cn(
                                                "relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur-2xl transition-all duration-700 transform-gpu",
                                                isCenter ? "scale-110 shadow-2xl z-20" : "scale-90 opacity-70 z-10"
                                            )}
                                            style={{ transformOrigin: "center center" }}
                                        >
                                            <video
                                                ref={(el) => {
                                                    videoRefs.current[index] = el;
                                                }}
                                                muted
                                                loop
                                                playsInline
                                                preload="auto"
                                                poster={feature.poster}
                                                className="w-full h-[400px] md:h-[520px] object-cover"
                                            >
                                                <source src={feature.video} type="video/mp4" />
                                            </video>

                                        </motion.div>

                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div ref={textRef} className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-160px] w-full max-w-3xl px-6 text-center">
                    <motion.div
                        key={features[selectedIndex].title}
                        className="min-h-[140px] md:min-h-[160px]"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            {features[selectedIndex].title.split("").map((char, i) => (
                                <motion.span
                                    key={i}
                                    custom={i}
                                    initial="hidden"
                                    animate={isTextInView ? "visible" : "hidden"}
                                    variants={typingLetterVariants}
                                    className="inline-block"
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </h3>

                        <p className="text-base md:text-lg text-white/70">
                            {features[selectedIndex].description.split("").map((char, i) => (
                                <motion.span
                                    key={i}
                                    custom={i + features[selectedIndex].title.length}
                                    initial="hidden"
                                    animate={isTextInView ? "visible" : "hidden"}
                                    variants={typingLetterVariants}
                                    className="inline-block"
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </p>
                    </motion.div>
                </div>

                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute left-[10px] top-1/2 -translate-y-1/2 pointer-events-auto">
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full border-white/20 bg-black/30 backdrop-blur-sm hover:bg-white/10 text-white"
                            onClick={scrollPrev}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                    </div>

                    <div className="absolute right-[10px] top-1/2 -translate-y-1/2 pointer-events-auto">
                        <Button
                            variant="outline"
                            size="icon"
                            className="rounded-full border-white/20 bg-black/30 backdrop-blur-sm hover:bg-white/10 text-white"
                            onClick={scrollNext}
                        >
                            <ChevronRight className="h-6 w-6" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

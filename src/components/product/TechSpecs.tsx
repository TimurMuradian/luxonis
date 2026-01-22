"use client";

import { useState } from "react";
import { useProduct } from "@/contexts/ProductContext";

import { cn } from "@/lib/utils";
import { techGalleryImages, techSpecs } from "@/lib/data";

import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import type { Variants } from "framer-motion";


export default function TechSpecs() {
    const { selectedVariant, setSelectedVariant } = useProduct();

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const mainImage = techGalleryImages[currentImageIndex];

    const prevImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? techGalleryImages.length - 1 : prev - 1
        );
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === techGalleryImages.length - 1 ? 0 : prev + 1
        );
    };
    const [modalOpen, setModalOpen] = useState(false);

    const currentSpecs = techSpecs[selectedVariant];

    const title = "Technical Specifications";
    const subtitle = "Detailed comparison across variants";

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
        <section id="tech-specs" className="relative md:pt-[200px] pb-[300px] pt-40 md:pb-60 bg-gradient-to-b from-black via-[#0d0624] to-[#1a0d3a] overflow-hidden">
            <div className="max-w-[95rem] mx-auto px-6">
                <div className="text-center mb-32">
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl">
                            <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                                <DialogTrigger asChild>
                                    <button className="group relative block w-full">
                                        <Image
                                            src={mainImage}
                                            alt="Technical view"
                                            width={800}
                                            height={600}
                                            priority
                                            className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Maximize2 className="h-12 w-12 text-white drop-shadow-lg" />
                                        </div>
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="!fixed !inset-0 !w-[90vw] !h-[90vh] !max-w-none !max-h-none !top-[50%] !left-[50%] !translate-x-[-50%] !translate-y-[-50%]">
                                    <DialogTitle className="sr-only">
                                        Product image gallery
                                    </DialogTitle>

                                    <div className="relative w-full h-full flex items-center justify-center">
                                        <button
                                            onClick={prevImage}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 p-3 text-white hover:bg-black/80 transition"
                                        >
                                            <ChevronLeft className="h-6 w-6" />
                                        </button>

                                        <Image
                                            src={mainImage}
                                            alt="Full view"
                                            width={1920}
                                            height={1080}
                                            className="max-h-[85vh] w-auto object-contain"
                                            priority
                                        />

                                        <button
                                            onClick={nextImage}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 p-3 text-white hover:bg-black/80 transition"
                                        >
                                            <ChevronRight className="h-6 w-6" />
                                        </button>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <div className="flex gap-4 overflow-x-auto pb-4">
                            {techGalleryImages.map((src, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentImageIndex(i)}
                                    className={cn(
                                        "flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all",
                                        mainImage === src ? "border-primary scale-110" : "border-white/20 opacity-70 hover:opacity-100 hover:scale-105"
                                    )}
                                >
                                    <Image
                                        src={src}
                                        alt={`Preview ${i + 1}`}
                                        width={96}
                                        height={96}
                                        className="w-full h-full object-cover"
                                        priority
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6 md:space-y-8">
                        <div className="flex gap-1 md:gap-2 bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl p-1 justify-between">
                            {["auto", "fixed", "wide"].map((v) => (
                                <Button
                                    key={v}
                                    variant="ghost"
                                    size="sm"
                                    className={cn(
                                        "flex-1 px-2 md:px-6 text-[10px] sm:text-xs md:text-sm font-medium transition-all h-8 md:h-10",
                                        selectedVariant === v ? "bg-primary text-white shadow-lg" : "text-white/70"
                                    )}
                                    onClick={() => setSelectedVariant(v as any)}
                                >
                                    {v === "auto" && "Auto Focus"}
                                    {v === "fixed" && "Fixed Focus"}
                                    {v === "wide" && "Wide FOV"}
                                </Button>
                            ))}
                        </div>

                        <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl overflow-hidden shadow-2xl">
                            <table className="w-full text-left text-white/90 border-collapse">
                                <tbody className="divide-y divide-white/5">
                                    {Object.entries(currentSpecs).map(([key, value], i) => (
                                        <tr key={i} className="hover:bg-white/5 transition-colors group">
                                            <td className="p-3 md:p-6 text-[11px] md:text-sm font-medium text-white/60 group-hover:text-white/80 w-1/3 md:w-auto align-top">
                                                {key}
                                            </td>

                                            <td className="p-3 md:p-6 text-[11px] md:text-sm">
                                                {typeof value === "object" ? (
                                                    <div className="space-y-1.5 md:space-y-2">
                                                        {Object.entries(value).map(([subKey, subValue]) => (
                                                            <div key={subKey} className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                                                                <span className="text-white/40 md:text-white/70 text-[10px] md:text-xs uppercase md:normal-case tracking-wider md:tracking-normal">
                                                                    {subKey}
                                                                </span>
                                                                <span className="font-semibold text-white">
                                                                    {subValue as string}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="font-semibold text-white block">
                                                        {value as string}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
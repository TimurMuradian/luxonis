"use client";

import { useState, useEffect } from "react";
import { useProduct } from "@/contexts/ProductContext";
import { cn } from "@/lib/utils";

import { useScrollNavigation } from "@/hooks/use_scroll_navigation";

import Link from "next/link";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DialogTitle } from "@radix-ui/react-dialog";
import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

import OrderFormSheet from "@/components/order/OrderFormSheet";

import type { Section } from "@/types/index";


export default function Header() {

    const {
        selectedVariant,
        setSelectedVariant,
        currentPrice,
        variants,
        navItems,
        activeSection,
        setActiveSection,
        isProgrammaticScroll
    } = useProduct();

    const { scrollY } = useScroll();

    const { scrollToSection } = useScrollNavigation();


    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setIsScrolled(latest > 50);
        });
        return () => unsubscribe();
    }, [scrollY]);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            if (isProgrammaticScroll) return;

            if (latest < 10) {
                setActiveSection("");
            }
        });

        return () => unsubscribe();
    }, [scrollY, isProgrammaticScroll]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (isProgrammaticScroll) return;

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id as Section);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: "-80px 0px -20% 0px",
            }
        );

        navItems.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [isProgrammaticScroll]);

    return (
        <motion.header
            initial={{ backdropFilter: "blur(0px)", backgroundColor: "rgba(0,0,0,0)" }}
            animate={{
                backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
                backgroundColor: isScrolled ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0)",
            }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12"
        >
            <div className="mx-auto flex max-w-8xl items-center justify-between">

                <Link href="/"
                    className="flex items-center"
                    onClick={() => {
                        scrollToSection();
                    }}>
                    <img src="/images/logo-white.svg" alt="Luxonis" className="h-10 w-auto" />
                </Link>

                <nav className="hidden md:flex items-center gap-10 px-2">
                    {navItems.map(({ label, id }) => (
                        <button
                            key={id}
                            onClick={() => scrollToSection(id)}
                            className={cn(
                                "relative text-lg font-medium text-white/80 transition-colors hover:text-white group cursor-pointer",
                                activeSection === id && "text-white"
                            )}
                        >
                            {label}
                            <motion.span
                                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary origin-left"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: activeSection === id ? 1 : 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                            />
                        </button>
                    ))}
                </nav>

                <div className="hidden min-[1400px]:flex items-center gap-6">
                    <ToggleGroup
                        type="single"
                        value={selectedVariant}
                        onValueChange={setSelectedVariant}
                        className="border border-white/20 bg-black/30 backdrop-blur-sm"
                    >
                        {variants.map((v) => (
                            <ToggleGroupItem
                                key={v.value}
                                value={v.value}
                                className={cn(
                                    "px-4 py-2 text-sm text-white/80 data-[state=on]:bg-primary data-[state=on]:text-white rounded-full transition-all"
                                )}
                            >
                                {v.label}
                            </ToggleGroupItem>
                        ))}
                    </ToggleGroup>
                    <span className="text-xl font-semibold text-white">{currentPrice}</span>
                </div>

                <div className="hidden md:flex min-[1400px]:hidden">
                    <OrderFormSheet />
                </div>

                <div className="md:hidden flex items-center gap-4">
                    <OrderFormSheet />
                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-white">
                                <Menu />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[320px] bg-black/95 backdrop-blur-md border-l border-white/10">
                            <DialogTitle className="sr-only">Navigation Menu</DialogTitle>
                            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                                <span className="text-lg font-medium text-white">Menu</span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-white hover:bg-white rounded-full"
                                    aria-label="Close menu"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <X className="h-5 w-5" />
                                </Button>
                            </div>
                            <div className="flex flex-col gap-8 mt-12">
                                {navItems.map(({ label, id }) => (
                                    <button
                                        key={id}
                                        onClick={() => {
                                            scrollToSection(id);
                                            setMobileOpen(false);
                                        }}
                                        className={cn(
                                            "text-xl font-medium text-white/80 transition-all hover:text-white relative group px-6 py-3",
                                            activeSection === id && "text-primary"
                                        )}
                                    >
                                        {label}
                                        <span className="absolute bottom-2 left-6 right-6 h-0.5 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                                    </button>
                                ))}
                            </div>
                            <div className="flex flex-col gap-8 mt-12 px-2">
                                <ToggleGroup
                                    type="single"
                                    value={selectedVariant}
                                    onValueChange={setSelectedVariant}
                                    className="border border-white/20 bg-black/30 backdrop-blur-sm w-full"
                                >
                                    {variants.map((v) => (
                                        <ToggleGroupItem
                                            key={v.value}
                                            value={v.value}
                                            className={cn(
                                                "flex-1 px-3 py-3 text-base text-white/80 data-[state=on]:bg-primary data-[state=on]:text-white rounded-full transition-all"
                                            )}
                                        >
                                            {v.label}
                                        </ToggleGroupItem>
                                    ))}
                                </ToggleGroup>
                                <div className="text-center text-xl font-semibold text-white">
                                    {currentPrice}
                                </div>
                                <OrderFormSheet />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>

            </div>
        </motion.header>
    );
}
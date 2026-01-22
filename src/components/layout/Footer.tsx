"use client";

import { useProduct } from "@/contexts/ProductContext";
import { useScrollNavigation } from "@/hooks/use_scroll_navigation";

import { footerSocialLinks, footerStaticSections } from "@/lib/data";

import Link from "next/link";


export default function Footer() {
    const { navItems } = useProduct();
    const { scrollToSection } = useScrollNavigation();

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-black text-white/80 border-t border-white/5">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0d0624]/50 to-black pointer-events-none" aria-hidden="true" />

            <div className="relative max-w-[1400px] mx-auto px-6 py-20">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-16">

                    <div className="flex flex-col gap-10 min-w-[240px]">
                        <Link
                            href="/"
                            className="inline-block transition-opacity hover:opacity-80"
                            onClick={() => scrollToSection()}
                        >
                            <img src="/images/logo-white.svg" alt="Luxonis" className="h-10 w-auto" />
                        </Link>

                        <div className="flex gap-6">
                            {footerSocialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/60 hover:text-white transition-all transform hover:scale-110"
                                    aria-label={label}
                                >
                                    <Icon className="w-6 h-6" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 lg:gap-x-24 gap-y-10 w-full lg:w-auto">

                        <ul className="space-y-4">
                            {navItems.map(({ label, id }) => (
                                <li key={id}>
                                    <button
                                        onClick={() => scrollToSection(id)}
                                        className="text-[15px] text-white/60 hover:text-white transition-colors text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-white/20 rounded"
                                    >
                                        {label}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        {footerStaticSections.map((section, idx) => (
                            <ul key={idx} className="space-y-4">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link  href={link.href} className="text-[15px] text-white/60 hover:text-white transition-colors duration-200">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>

                <div className="mt-20 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
                    <div className="text-center md:text-left">
                        <p>© {currentYear} Luxonis. All rights reserved.</p>
                        <p className="mt-1">Built with passion for edge AI vision.</p>
                    </div>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
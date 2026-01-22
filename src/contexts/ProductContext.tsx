"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Variant, Section, ProductContextType } from "@/types/index";
import { productVariants, navItems } from "@/lib/data";

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [selectedVariant, setSelectedVariant] = useState<Variant>("auto");
    const [activeSection, setActiveSection] = useState<Section>("");
    const [isProgrammaticScroll, setIsProgrammaticScroll] = useState(false);


    useEffect(() => {
        const saved = localStorage.getItem("selectedVariant");
        if (saved && ["auto", "fixed", "wide"].includes(saved)) {
            setSelectedVariant(saved as Variant);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("selectedVariant", selectedVariant);
    }, [selectedVariant]);

    const currentPrice = productVariants.find(v => v.value === selectedVariant)?.price || "";

    return (
        <ProductContext.Provider
            value={{
                selectedVariant,
                setSelectedVariant,
                currentPrice,
                variants: productVariants,
                navItems,
                activeSection,
                setActiveSection,
                isProgrammaticScroll,
                setIsProgrammaticScroll,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProduct(): ProductContextType {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error("useProduct must be used within ProductProvider");
    }
    return context;
}
import { LucideIcon } from "lucide-react";

export type Variant = "auto" | "fixed" | "wide";

export type StaticImagePath = `/images/${string}`;

export type StaticVideoPath = `/videos/${string}`;

export type Section =
    | "where-to-use"
    | "key-features"
    | "tech-specs"
    | "getting-started"
    | "why-choose"
    | "";


interface BaseContent {
    readonly title: string;
    readonly description: string;
}

export type SpecValue = string | Record<string, string>;

export type VariantSpecs = Record<string, SpecValue>;

export interface FormValues {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    variant: Variant;
}

export interface VariantInfo {
    readonly value: Variant;
    readonly label: string;
    readonly price: string;
    readonly description?: string;
}

export interface NavItem {
    readonly label: string;
    readonly id: Section;
}

export interface UseCase extends BaseContent {
    readonly image: string;
}

export interface Feature extends BaseContent {
    readonly video: StaticVideoPath;
    readonly poster: StaticImagePath;
}

export interface StartStep extends BaseContent {
    readonly id: number;
    readonly image: string;
}

export interface WhyChooseReason {
    readonly id: string;
    readonly title: string;
    readonly description: string;
}


export interface ProductContextType {
    selectedVariant: Variant;
    setSelectedVariant: (variant: Variant) => void;
    activeSection: Section;
    setActiveSection: (section: Section) => void;
    currentPrice: string;
    variants: readonly VariantInfo[];
    navItems: readonly NavItem[];
    isProgrammaticScroll: boolean;
    setIsProgrammaticScroll: (isProgrammaticScroll: boolean) => void;
}


export interface FooterLink {
    label: string;
    href: string;
}

export interface SocialLink extends FooterLink {
    icon: LucideIcon;
}

export interface LinkSection {
    title?: string;
    links: FooterLink[];
}
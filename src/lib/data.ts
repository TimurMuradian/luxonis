import {
    Twitter,
    Youtube,
    Linkedin,
    Github
} from "lucide-react";

import type {
    VariantInfo,
    Variant,
    VariantSpecs,
    NavItem,
    UseCase,
    Feature,
    StartStep,
    WhyChooseReason,
    SocialLink,
    LinkSection,
    StaticImagePath,
} from "@/types/index";


const SENSOR_BASES = {
    OV9282: {
        "Type": "Monochrome",
        "DFOV / HFOV / VFOV": "84.5° / 77° / 52.7°",
        "Size": "1/4\"",
        "Shutter": "Global",
    },
    IMX586: {
        "Type": "Color",
        "Size": "1/2\"",
        "Shutter": "Rolling",
    }
} as const;


export const productVariants: readonly VariantInfo[] = [
    { value: "auto", label: "Auto Focus", price: "$499" },
    { value: "fixed", label: "Fixed Focus", price: "$479" },
    { value: "wide", label: "Wide", price: "$529" },
] as const;

export const navItems: readonly NavItem[] = [
    { label: "Where To Use", id: "where-to-use" },
    { label: "Key Features", id: "key-features" },
    { label: "Tech Specs", id: "tech-specs" },
    { label: "Getting started", id: "getting-started" },
    { label: "Why Choose", id: "why-choose" },
] as const;

export const useCases: readonly UseCase[] = [
    {
        title: "Agriculture & Industrial Equipment",
        description: "From crop monitoring to precision harvesting, Luxonis’s depth and AI solutions empower farmers with real-time insights.",
        image: "/images/where-to-use/agriculture.webp",
    },
    {
        title: "Robotics & AMRs",
        description: "Enhance AMR performance with precise depth perception and real-time inference for navigation and obstacle avoidance.",
        image: "/images/where-to-use/robotics.webp",
    },
    {
        title: "Manufacturing & Automation",
        description: "Revolutionize manufacturing with vision systems for quality inspection and robotic assembly.",
        image: "/images/where-to-use/manucrafting.webp",
    },
    {
        title: "Warehousing & Logistics",
        description: "Optimize operations with AI vision solutions that streamline sorting, tracking, and inventory management.",
        image: "/images/where-to-use/logistics.webp",
    },
    {
        title: "Retail & Commercial Spaces",
        description: "Enhance customer engagement and operational efficiency with AI-powered shopper insights.",
        image: "/images/where-to-use/retail.webp",
    },
    {
        title: "Smart Cities & Transportation",
        description: "Improve safety and efficiency with vision systems for parking and traffic monitoring.",
        image: "/images/where-to-use/transportation.webp",
    },
    {
        title: "MedTech & Healthcare",
        description: "From patient monitoring to surgical assistance, Luxonis delivers advanced AI precision.",
        image: "/images/where-to-use/healthcare.webp",
    },
    {
        title: "Security & Safety",
        description: "Strengthen workplace safety with AI-driven vision that detects hazards in real-time.",
        image: "/images/where-to-use/warehousing.webp",
    },
] as const;

export const features: readonly Feature[] = [
    {
        title: "Built to Last",
        description: "OAK 4 is engineered for demanding environments. Reliable performance when and where it matters most.",
        video: "/videos/key-features/customer-durability.mp4",
        poster: "/images/key-features/built-to-last.png",
    },
    {
        title: "AI Enhanced Perception",
        description: "Fully sealed, dust-tight and water-resistant for the most demanding industrial environments.",
        video: "/videos/key-features/rgb.mp4",
        poster: "/images/key-features/built-to-last.png",
    },
    {
        title: "Luxonis Hub",
        description: "Cloud device-management software that transforms OAK 4 into a complete vision system.",
        video: "/videos/key-features/hub.mp4",
        poster: "/images/key-features/built-to-last.png",
    },
    {
        title: "Stereo Depth Performance",
        description: "Industry-leading depth-estimation models designed to deliver accurate 3D perception.",
        video: "/videos/key-features/deph.mp4",
        poster: "/images/key-features/built-to-last.png",
    },
] as const;

export const techSpecs: Record<Variant, VariantSpecs> = {
    auto: {
        "Sensor 1 - OV9282": { ...SENSOR_BASES.OV9282, "Focus": "Auto" },
        "Sensor 2 - IMX586": {
            ...SENSOR_BASES.IMX586,
            "DFOV / HFOV / VFOV": "82.4° / 67.3° / 53°",
            "Focus": "Auto"
        },
        "Connection": "USB 2/3 (up to 10 Gbps)",
        "Dot projector": "Yes",
        "Infrared": "Yes",
        "IMU": "Yes",
    },
    fixed: {
        "Sensor 1 - OV9282": { ...SENSOR_BASES.OV9282, "Focus": "Fixed" },
        "Sensor 2 - IMX586": {
            ...SENSOR_BASES.IMX586,
            "DFOV / HFOV / VFOV": "78° / 66° / 52°",
            "Focus": "Fixed"
        },
        "Connection": "USB 2/3 (up to 10 Gbps)",
        "Dot projector": "No",
        "Infrared": "No",
        "IMU": "Yes",
    },
    wide: {
        "Sensor 1 - OV9282": {
            "Type": "Monochrome",
            "DFOV / HFOV / VFOV": "145° / 127° / 80°",
            "Size": "1/4\"",
            "Shutter": "Global",
            "Focus": "Fixed",
        },
        "Sensor 2 - IMX586": {
            "Type": "Color",
            "DFOV / HFOV / VFOV": "120° / 95° / 72°",
            "Size": "1/2\"",
            "Shutter": "Rolling",
            "Focus": "Fixed",
        },
        "Connection": "Ethernet 2.5Gbps",
        "Dot projector": "No",
        "Infrared": "No",
        "IMU": "Yes",
    },
} as const;

export const startSteps: readonly StartStep[] = [
    {
        id: 1,
        title: "Connectors",
        description: "M8 aux connector has 8pin female A-coded connector and the M12 ethernet has 8pin female X-coded connector.",
        image: "/images/getting-started/connectors.webp",
    },
    {
        id: 2,
        title: "Powering",
        description: "OAK4 cameras require PoE+ (802.3at, 30W). Status light should turn solid blue when ready.",
        image: "/images/getting-started/powering.webp",
    },
    {
        id: 3,
        title: "OAK Viewer",
        description: "Desktop GUI application that allows you to visualize streams and interact with the device.",
        image: "/images/getting-started/viewer.webp",
    },
    {
        id: 4,
        title: "(Optional) Connect to Hub",
        description: "Connect to Luxonis Hub to explore the ecosystem and manage deployments centrally.",
        image: "/images/getting-started/hub.webp",
    },
] as const;

export const whyChooseReasons: readonly WhyChooseReason[] = [
    {
        id: "01",
        title: "Unmatched Performance",
        description: "52 TOPS of on-device AI power delivers real-time inference at the edge.",
    },
    {
        id: "02",
        title: "Built for the Real World",
        description: "IP67-rated rugged design withstands dust, water, and extreme temperatures.",
    },
    {
        id: "03",
        title: "Seamless Integration",
        description: "PoE+, 10Gbps USB, and open-source DepthAI ecosystem for easy scaling.",
    },
    {
        id: "04",
        title: "Future-Proof Platform",
        description: "Continuous updates ensure your OAK-4 remains at the forefront of vision AI.",
    },
] as const;

export const techGalleryImages: readonly StaticImagePath[] = [
    "/images/tech-specs/OAK_D_1.webp",
    "/images/tech-specs/OAK_D_2.webp",
    "/images/tech-specs/OAK_D_3.webp",
    "/images/tech-specs/OAK_D_4.webp",
    "/images/tech-specs/OAK_D_5.webp",
] as const;

export const footerSocialLinks: readonly SocialLink[] = [
    { icon: Twitter, href: "https://twitter.com/luxonisai", label: "Twitter" },
    { icon: Youtube, href: "https://youtube.com/@LuxonisAI", label: "YouTube" },
    { icon: Linkedin, href: "https://linkedin.com/company/luxonis", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/luxonis", label: "GitHub" },
] as const;

export const footerStaticSections: readonly LinkSection[] = [
    {
        links: [
            { label: "About Us", href: "/about" },
            { label: "Careers", href: "/careers" },
            { label: "Blog", href: "/blog" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        links: [
            { label: "Distributors", href: "/distributors" },
            { label: "Support", href: "/support" },
            { label: "Forum", href: "https://discuss.luxonis.com" },
            { label: "Docs", href: "https://docs.luxonis.com" },
            { label: "Blog", href: "/blog" },
            { label: "Stereo Tuning Assistance", href: "/tuning" },
        ],
    },
    {
        links: [
            { label: "Store", href: "/store" },
            { label: "OAK Cameras", href: "/products/oak-cameras" },
            { label: "OAK Modules", href: "/products/oak-modules" },
            { label: "Guide", href: "/guide" },
            { label: "Warranty & Refund Policy", href: "/warranty" },
        ],
    },
] as const;
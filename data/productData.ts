import {
    Factory,
    Wind,
    Filter,
    Flame,
    ShieldCheck,
    LucideIcon,
} from "lucide-react";

export interface Product {
    id: number;
    title: string;
    slug: string;
    description: string;
    image: string;
    icon: LucideIcon;
    featured?: boolean;
}

export const products: Product[] = [
    {
        id: 1,
        title: "Bag Filter System",
        slug: "bag-filter-system",
        description:
            "High-efficiency bag filter systems designed for industrial dust collection and clean air compliance.",
        image: "/products/bag-filter.jpg",
        icon: Filter,
        featured: true,
    },
    {
        id: 2,
        title: "Cyclone Dust Collector",
        slug: "cyclone-dust-collector",
        description:
            "Robust cyclone separators for removing coarse dust particles with low maintenance requirements.",
        image: "/products/cyclone.jpg",
        icon: Wind,
        featured: true,
    },
    {
        id: 3,
        title: "Wet Scrubber",
        slug: "wet-scrubber",
        description:
            "Efficient wet scrubber solutions for controlling gaseous pollutants, fumes, and industrial emissions.",
        image: "/products/wet-scrubber.jpg",
        icon: ShieldCheck,
        featured: true,
    },
    {
        id: 4,
        title: "Industrial Chimney",
        slug: "industrial-chimney",
        description:
            "Custom-engineered industrial chimneys built for durability, safety, and emission dispersion.",
        image: "/products/Industrial Chimney.jpg",
        icon: Factory,
    },
    {
        id: 5,
        title: "Incineration System",
        slug: "incineration-system",
        description:
            "Advanced incineration systems for safe and environmentally compliant waste disposal.",
        image: "/products/wet-scrubber.jpg",
        icon: Flame,
    },
];
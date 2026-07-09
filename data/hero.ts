import {
    Award,
    FolderKanban,
    Users,
    Leaf,
} from "lucide-react";

export interface HeroSlide {
    id: number;
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    description: string;
    primaryButton: {
        label: string;
        href: string;
    };
    secondaryButton: {
        label: string;
        href: string;
    };
    backgroundImage: string;
}

export const heroSlides: HeroSlide[] = [
    {
        id: 1,

        badge: "Cleaner Air • Better Tomorrow",

        title: "Engineering",

        highlight: "Cleaner",

        subtitle: "Industries.",

        description:
            "SBVT Environmental Engineers delivers advanced air pollution control systems engineered to improve industrial efficiency, environmental compliance, and sustainable manufacturing.",

        primaryButton: {
            label: "Explore Products",
            href: "/products",
        },

        secondaryButton: {
            label: "Get A Quote",
            href: "/contact",
        },
        backgroundImage: "/hero/Hero-1.png",
    },

    {
        id: 2,

        badge: "Industrial Air Pollution Solutions",

        title: "Advanced",

        highlight: "Filtration",

        subtitle: "Systems.",

        description:
            "From dust collection systems to wet scrubbers and industrial blowers, our engineered solutions ensure cleaner production environments with maximum operational efficiency.",

        primaryButton: {
            label: "View Solutions",
            href: "/products",
        },

        secondaryButton: {
            label: "Contact Experts",
            href: "/contact",
        },

        backgroundImage: "/hero/Hero-2.png",

    },

    {
        id: 3,

        badge: "Trusted Engineering Partner",

        title: "Building",

        highlight: "Sustainable",

        subtitle: "Tomorrow.",

        description:
            "With decades of engineering expertise and successful industrial installations, SBVT helps businesses achieve environmental compliance while driving long-term operational excellence.",

        primaryButton: {
            label: "Our Projects",
            href: "/projects",
        },

        secondaryButton: {
            label: "Start Your Project",
            href: "/contact",
        },

         backgroundImage: "/hero/Hero-3.png",
    },
];

export const heroStats = [
    {
        value: 10,
        suffix: "+",
        label: "Years of Experience",
        icon: Award,
    },
    {
        value: 250,
        suffix: "+",
        label: "Projects Delivered",
        icon: FolderKanban,
    },
    {
        value: 100,
        suffix: "+",
        label: "Happy Clients",
        icon: Users,
    },
    {
        value: 4,
        suffix: "+",
        label: "Product Categories",
        icon: Leaf,
    },
];
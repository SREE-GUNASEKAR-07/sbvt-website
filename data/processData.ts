import {
    ClipboardList,
    Search,
    DraftingCompass,
    Factory,
    Wrench,
    Headset,
} from "lucide-react";

export const processSteps = [
    {
        id: 1,
        step: "01",
        title: "Consultation",
        description:
            "We understand your industrial processes, environmental challenges, and compliance requirements to define the right solution.",
        icon: ClipboardList,
    },
    {
        id: 2,
        step: "02",
        title: "Site Inspection",
        description:
            "Our engineering team conducts a detailed site assessment, collecting technical data and evaluating installation conditions.",
        icon: Search,
    },
    {
        id: 3,
        step: "03",
        title: "Design & Engineering",
        description:
            "Custom pollution control systems are designed using proven engineering practices to ensure efficiency and reliability.",
        icon: DraftingCompass,
    },
    {
        id: 4,
        step: "04",
        title: "Manufacturing",
        description:
            "Every system is manufactured using quality materials and strict production standards for long-term performance.",
        icon: Factory,
    },
    {
        id: 5,
        step: "05",
        title: "Installation & Commissioning",
        description:
            "Our experts oversee installation, testing, and commissioning to ensure seamless integration and optimal operation.",
        icon: Wrench,
    },
    {
        id: 6,
        step: "06",
        title: "After-Sales Support",
        description:
            "We provide maintenance, technical assistance, and ongoing support to maximize system efficiency throughout its lifecycle.",
        icon: Headset,
    },
];
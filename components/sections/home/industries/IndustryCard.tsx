"use client";

import { motion } from "framer-motion";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface IndustryCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
}

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

export default function IndustryCard({
    title,
    description,
    icon: Icon,
}: IndustryCardProps) {
    return (
        <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-[#E8ECE9]
                bg-white
                p-8
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#93C83F]/30
                hover:shadow-[0_25px_60px_rgba(11,79,61,0.10)]
            "
        >
            {/* Hover Glow */}

            <div
                className="
                    absolute
                    -right-12
                    -top-12
                    h-32
                    w-32
                    rounded-full
                    bg-[#93C83F]/10
                    opacity-0
                    blur-3xl
                    transition-all
                    duration-500
                    group-hover:opacity-100
                "
            />

            {/* Icon */}

            <div
                className="
                    relative
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EEF7E3]
                    text-[#0B4F3D]
                    transition-all
                    duration-300
                    group-hover:bg-[#93C83F]
                    group-hover:text-white
                "
            >
                <Icon size={30} strokeWidth={2} />
            </div>

            {/* Content */}

            <div className="relative mt-7">
                <h3
                    className="
                        text-xl
                        font-bold
                        text-[#081C15]
                        transition-colors
                        duration-300
                        group-hover:text-[#0B4F3D]
                    "
                >
                    {title}
                </h3>

                <p
                    className="
                        mt-4
                        text-[15px]
                        leading-7
                        text-[#69737B]
                    "
                >
                    {description}
                </p>
            </div>

            {/* Bottom Link */}

            <div
                className="
                    mt-8
                    flex
                    items-center
                    gap-2
                    font-semibold
                    text-[#93C83F]
                    transition-all
                    duration-300
                "
            >
                <span>Learn More</span>

                <ArrowUpRight
                    size={18}
                    className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                        group-hover:-translate-y-1
                    "
                />
            </div>

            {/* Bottom Accent */}

            <div
                className="
                    absolute
                    bottom-0
                    left-0
                    h-1
                    w-0
                    rounded-r-full
                    bg-[#93C83F]
                    transition-all
                    duration-500
                    group-hover:w-full
                "
            />
        </motion.div>
    );
}
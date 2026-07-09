"use client";

import { motion } from "framer-motion";
import { LucideIcon, ArrowUpRight } from "lucide-react";

interface WhyChooseCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    index: number;
}

export default function WhyChooseCard({
    title,
    description,
    icon: Icon,
    index,
}: WhyChooseCardProps) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 40,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.25,
            }}
            transition={{
                duration: 0.65,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
                y: -10,
            }}
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/4
                p-8
                backdrop-blur-xl
                transition-all
                duration-500
                hover:border-[#93C83F]/50
                hover:bg-white/[0.07]
            "
        >
            {/* Background Glow */}

            <div
                className="
                    absolute
                    -right-20
                    -top-20
                    h-40
                    w-40
                    rounded-full
                    bg-[#93C83F]/10
                    blur-3xl
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                "
            />

            {/* Icon */}

            <motion.div
                whileHover={{
                    rotate: 10,
                    scale: 1.08,
                }}
                transition={{
                    duration: 0.3,
                }}
                className="
                    relative
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-[#93C83F]/20
                    bg-[#93C83F]/10
                    transition-all
                    duration-300
                    group-hover:bg-[#93C83F]
                    group-hover:shadow-[0_15px_40px_rgba(147,200,63,.35)]
                "
            >
                <Icon
                    className="
                        h-7
                        w-7
                        text-[#93C83F]
                        transition-colors
                        duration-300
                        group-hover:text-[#07110D]
                    "
                />
            </motion.div>

            {/* Content */}

            <div className="relative mt-8">

                <h3
                    className="
                        text-2xl
                        font-bold
                        tracking-tight
                        text-white
                    "
                >
                    {title}
                </h3>

                <p
                    className="
                        mt-4
                        text-[15px]
                        leading-7
                        text-white/65
                        transition-colors
                        duration-300
                        group-hover:text-white/90
                    "
                >
                    {description}
                </p>

            </div>

            {/* Bottom Line */}

            <div
                className="
                    mt-8
                    flex
                    items-center
                    justify-between
                "
            >
                <span
                    className="
                        h-px
                        flex-1
                        bg-white/10
                        transition-all
                        duration-500
                        group-hover:bg-[#93C83F]/40
                    "
                />

                <motion.div
                    whileHover={{
                        x: 3,
                        y: -3,
                    }}
                    className="
                        ml-4
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/10
                        bg-white/5
                        transition-all
                        duration-300
                        group-hover:border-[#93C83F]
                        group-hover:bg-[#93C83F]
                    "
                >
                    <ArrowUpRight
                        size={18}
                        className="
                            text-white/70
                            transition-colors
                            duration-300
                            group-hover:text-[#07110D]
                        "
                    />
                </motion.div>
            </div>

            {/* Top Accent */}

            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-1
                    w-0
                    rounded-full
                    bg-[#93C83F]
                    transition-all
                    duration-500
                    group-hover:w-full
                "
            />
        </motion.div>
    );
}
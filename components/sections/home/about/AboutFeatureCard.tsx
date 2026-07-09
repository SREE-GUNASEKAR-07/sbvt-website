"use client";
import { motion, Variants } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    description: string;
    icon: LucideIcon;
}

const container: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const fadeUp: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

export default function AboutFeatureCard({
    title,
    description,
    icon: Icon,
}: Props) {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{
                once: true,
                amount: 0.3,
            }}
            whileHover={{
                x: 8,
            }}
            className="
                group
                flex
                items-start
                gap-5
                w-full
            "
        >
            {/* Icon */}

            <motion.div
                variants={fadeUp}
                className="
                    flex
                    h-16
                    w-16
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#E8EEE8]
                    bg-[#F7FAF6]
                    transition-all
                    duration-300
                    group-hover:bg-[#93C83F]
                    group-hover:border-[#93C83F]
                    group-hover:shadow-lg
                "
            >
                <Icon
                    size={28}
                    strokeWidth={1.8}
                    className="
                        text-[#0B4F3D]
                        transition-colors
                        duration-300
                        group-hover:text-white
                    "
                />
            </motion.div>

            {/* Content */}

            <div className="flex-1 pt-1">

                <motion.h3
                    variants={fadeUp}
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
                </motion.h3>

                <motion.p
                    variants={fadeUp}
                    className="
                        mt-2
                        text-[15px]
                        leading-7
                        text-[#69737B]
                    "
                >
                    {description}
                </motion.p>

            </div>
        </motion.div>
    );
}
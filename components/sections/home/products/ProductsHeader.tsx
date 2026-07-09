"use client";

import { motion } from "framer-motion";

interface ProductsHeaderProps {
    badge?: string;
    title: string;
    highlight?: string;
    description?: string;
    align?: "left" | "center";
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

export default function ProductsHeader({
    badge = "Our Products",
    title,
    highlight,
    description,
    align = "center",
}: ProductsHeaderProps) {
    const isCenter = align === "center";

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.3,
            }}
            transition={{
                staggerChildren: 0.12,
            }}
            className={`
                mx-auto
                max-w-4xl
                ${isCenter ? "text-center" : "text-left"}
            `}
        >
            {/* Badge */}

            <motion.span
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="
                    inline-flex
                    items-center
                    rounded-full
                    bg-[#EEF7E3]
                    px-4
                    py-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#93C83F]
                "
            >
                {badge}
            </motion.span>

            {/* Heading */}

            <motion.h2
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="
                    mt-6
                    text-4xl
                    font-extrabold
                    leading-tight
                    tracking-tight
                    text-[#081C15]
                    md:text-5xl
                "
            >
                {title}

                {highlight && (
                    <>
                        <br />

                        <span className="italic text-[#93C83F]">
                            {highlight}
                        </span>
                    </>
                )}
            </motion.h2>

            {/* Description */}

            {description && (
                <motion.p
                    variants={fadeUp}
                    transition={{ duration: 0.6 }}
                    className="
                        mx-auto
                        mt-6
                        max-w-2xl
                        text-[16px]
                        leading-8
                        text-[#69737B]
                    "
                >
                    {description}
                </motion.p>
            )}
        </motion.div>
    );
}
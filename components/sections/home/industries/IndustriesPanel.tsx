"use client";

import { motion } from "framer-motion";
import IndustryGrid from "./IndustryGrid";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 40,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

export default function IndustriesPanel() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.2,
            }}
            transition={{
                staggerChildren: 0.12,
            }}
            className="flex flex-col items-center"
        >
            {/* Badge */}

            <motion.span
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-[#93C83F]/20
                    bg-[#EEF7E3]
                    px-5
                    py-2
                    text-xs
                    font-bold
                    uppercase
                    tracking-[0.22em]
                    text-[#93C83F]
                "
            >
                Industries We Serve
            </motion.span>

            {/* Heading */}

            <motion.h2
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="
                    mt-6
                    max-w-4xl
                    text-center
                    text-4xl
                    font-extrabold
                    leading-tight
                    tracking-tight
                    text-[#081C15]
                    md:text-5xl
                    lg:text-6xl
                "
            >
                Engineering Solutions Across
                <br />

                <span className="text-[#93C83F]">
                    Diverse Industrial Sectors
                </span>
            </motion.h2>

            {/* Description */}

            <motion.p
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="
                    mt-8
                    max-w-3xl
                    text-center
                    text-lg
                    leading-8
                    text-[#69737B]
                "
            >
                SBVT delivers advanced air pollution control systems for
                industries of every scale. Our engineered solutions help
                businesses improve environmental compliance, optimize plant
                performance, and build a more sustainable future through
                reliable and efficient pollution control technologies.
            </motion.p>

            {/* Divider */}

            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="
                    mt-12
                    h-px
                    w-32
                    rounded-full
                    bg-linear-to-r
                    from-transparent
                    via-[#93C83F]
                    to-transparent
                "
            />

            {/* Industry Grid */}

            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="mt-16 w-full"
            >
                <IndustryGrid />
            </motion.div>
        </motion.div>
    );
}
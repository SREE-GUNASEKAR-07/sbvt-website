"use client";

import { motion, Variants } from "framer-motion";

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
export default function WhyChooseHeader() {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{
                once: true,
                amount: 0.35,
            }}
            className="mx-auto max-w-2xl text-center"
        >
            {/* Badge */}

            <motion.div
                variants={fadeUp}
                className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-[#93C83F]/20
                    bg-[#93C83F]/10
                    px-5
                    py-2
                    backdrop-blur-xl
                "
            >
                <span
                    className="
                        text-[11px]
                        font-bold
                        uppercase
                        tracking-[0.28em]
                        text-[#93C83F]
                    "
                >
                    Why Choose SBVT
                </span>
            </motion.div>

            {/* Heading */}

            <motion.h2
                variants={fadeUp}
                className="
                    mt-4
                    text-4xl
                    font-extrabold
                    leading-tight
                    tracking-tight
                    text-white
                    md:text-4xl
                    lg:text-5xl
                "
            >
                Solutions That Make a{" "}

                <motion.span
                    variants={fadeUp}
                    className="italic text-[#93C83F]"
                >
                    Difference
                </motion.span>
            </motion.h2>

            {/* Description */}

            <motion.p
                variants={fadeUp}
                className="
                    mx-auto
                    mt-4
                    max-w-2xl
                    text-lg
                    leading-8
                    text-white/65
                "
            >
                Every solution we engineer is designed to improve industrial
                efficiency, environmental compliance, and long-term operational
                reliability through innovative pollution control technology.
            </motion.p>
        </motion.div>
    );
}
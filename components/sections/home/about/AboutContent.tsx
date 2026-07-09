"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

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

export default function AboutContent() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.3,
            }}
            transition={{
                staggerChildren: 0.15,
            }}
            className="lg:col-span-5"
        >
            {/* Badge */}

            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center rounded-full bg-[#93C83F]/10 px-4 py-2"
            >
                <span className="text-[12px] font-bold uppercase tracking-[0.28em] text-[#93C83F]">
                    About SBVT
                </span>
            </motion.div>

            {/* Heading */}

            <motion.h2
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className="
                    mt-7
                    max-w-xl
                    text-[42px]
                    font-extrabold
                    leading-[1.12]
                    tracking-[-0.03em]
                    text-[#081C15]
                    lg:text-[52px]
                "
            >
                Pioneers in
                <br />

                Pollution Control

                <br />

                <span className="italic text-[#93C83F]">
                    Solutions
                </span>
            </motion.h2>

            {/* Description */}

            <motion.p
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className="
                    mt-8
                    max-w-lg
                    text-[17px]
                    leading-8
                    text-[#5E6A67]
                "
            >
                With a vision to create a cleaner and healthier
                environment, SBVT Environmental Engineers designs,
                manufactures and delivers high-performance air
                pollution control systems tailored to the needs of
                modern industries while ensuring environmental
                compliance and long-term operational excellence.
            </motion.p>

            {/* Button */}

            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className="mt-10"
            >
                <Link
                    href="/about"
                    className="
                        group
                        inline-flex
                        items-center
                        gap-3
                        rounded-xl
                        bg-[#0B4F3D]
                        px-8
                        py-4
                        text-[15px]
                        font-semibold
                        text-white
                        shadow-lg
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:bg-[#93C83F]
                        hover:text-[#07110D]
                        hover:shadow-[0_15px_35px_rgba(147,200,63,.35)]
                    "
                >
                    Know More About Us

                    <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                </Link>
            </motion.div>
        </motion.div>
    );
}

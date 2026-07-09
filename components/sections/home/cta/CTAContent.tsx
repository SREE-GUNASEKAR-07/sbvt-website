"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    whileInView: {
        opacity: 1,
        y: 0,
    },
};

export default function CTAContent() {
    return (
        <div
            className="
                flex
                flex-col
                items-center
                justify-between
                gap-10
                px-8
                py-10
                text-center
                lg:flex-row
                lg:px-14
                lg:py-12
                lg:text-left
            "
        >
            {/* Left */}

            {/* <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-4"
            >
                <div
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-full
                        bg-[#93C83F]/20
                        ring-1
                        ring-[#93C83F]/30
                        transition-all
                        duration-300
                        hover:scale-110
                        hover:bg-[#93C83F]
                        hover:ring-[#93C83F]
                    "
                >
                    <Play
                        size={22}
                        fill="currentColor"
                        className="ml-1 text-[#93C83F] transition-colors duration-300 hover:text-[#07110D]"
                    />
                </div>

                <div>
                    <p className="text-sm font-semibold text-white">
                        Watch Company Profile
                    </p>

                    <span className="text-sm text-white/60">
                        Learn more about SBVT
                    </span>
                </div>
            </motion.div> */}

            {/* Center */}

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="max-w-2xl"
            >
                <h2
                    className="
                        text-3xl
                        font-extrabold
                        leading-tight
                        tracking-tight
                        text-white
                        md:text-4xl
                        lg:text-5xl
                    "
                >
                    Let's Build a Cleaner

                    <br />

                    <span className="text-[#93C83F]">
                        & Greener
                    </span>{" "}

                    Tomorrow
                </h2>
            </motion.div>

            {/* Right */}

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                <Link
                    href="/contact"
                    className="
                        group
                        inline-flex
                        items-center
                        gap-3
                        rounded-xl
                        bg-[#93C83F]
                        px-8
                        py-4
                         text-white
                        text-base
                        font-semibold
                        shadow-[0_15px_35px_rgba(147,200,63,.30)]
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:shadow-[0_25px_50px_rgba(147,200,63,.45)]
                    "
                >
                    Contact Us Today

                    <ArrowRight
                        size={18}
                        className="
                            transition-transform
                            
                            duration-300
                            group-hover:translate-x-1
                        "
                    />
                </Link>
            </motion.div>
        </div>
    );
}
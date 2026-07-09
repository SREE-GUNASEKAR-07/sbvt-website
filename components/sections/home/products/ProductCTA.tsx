"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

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

export default function ProductCTA() {
    return (
        <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.3,
            }}
            transition={{ duration: 0.6 }}
            className="
                flex
                flex-col
                items-center
                justify-center
                gap-6
                rounded-3xl
                border
                border-[#E8ECE9]
                bg-[#F8FBF7]
                px-8
                py-10
                text-center
            "
        >
            {/* Heading */}

            <h3
                className="
                    text-2xl
                    font-bold
                    tracking-tight
                    text-[#081C15]
                "
            >
                Looking for a customized solution?
            </h3>

            {/* Description */}

            <p
                className="
                    max-w-2xl
                    text-[16px]
                    leading-8
                    text-[#69737B]
                "
            >
                Explore our complete range of air pollution control
                systems or get in touch with our engineering team for a
                solution tailored to your industrial requirements.
            </p>

            {/* Actions */}

            <div className="flex flex-wrap justify-center gap-4">
                <Link
                    href="/products"
                    className="
                        group
                        inline-flex
                        items-center
                        gap-3
                        rounded-xl
                        bg-[#93C83F]
                        px-7
                        py-3.5
                        font-semibold
                        text-[#07110D]
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:shadow-[0_15px_35px_rgba(147,200,63,.30)]
                    "
                >
                    View All Products

                    <ArrowRight
                        size={18}
                        className="
                            transition-transform
                            duration-300
                            group-hover:translate-x-1
                        "
                    />
                </Link>

                <Link
                    href="/contact"
                    className="
                        inline-flex
                        items-center
                        rounded-xl
                        border
                        border-[#0B4F3D]
                        px-7
                        py-3.5
                        font-semibold
                        text-[#0B4F3D]
                        transition-all
                        duration-300
                        hover:bg-[#0B4F3D]
                        hover:text-white
                    "
                >
                    Contact Engineering Team
                </Link>
            </div>
        </motion.div>
    );
}
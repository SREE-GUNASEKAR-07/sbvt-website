"use client";

import { motion } from "framer-motion";
import ProcessTimeline from "./ProcessTimeline";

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

export default function ProcessPanel() {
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
                Our Engineering Process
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
                From Initial Consultation
                <br />

                <span className="text-[#93C83F]">
                    To Long-Term Support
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
                Every SBVT project follows a structured engineering
                methodology designed to deliver reliable, efficient,
                and compliant air pollution control solutions. From
                understanding your operational requirements to design,
                manufacturing, installation, commissioning, and
                after-sales support, we ensure quality at every stage
                of the project lifecycle.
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

            {/* Timeline */}

            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="mt-20 w-full"
            >
                <ProcessTimeline />
            </motion.div>
        </motion.div>
    );
}
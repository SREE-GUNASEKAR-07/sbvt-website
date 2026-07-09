"use client";

import { motion } from "framer-motion";

import ProcessMilestone from "./ProcessMilestone";
import { processSteps } from "@/data/processData";

const topSteps = processSteps.slice(0, 3);
const bottomSteps = processSteps.slice(3);

export default function ProcessTimeline() {
    return (
        <>
            {/* ================= MOBILE ================= */}

            <div className="space-y-10 lg:hidden">
                {processSteps.map((step) => (
                    <ProcessMilestone
                        key={step.id}
                        {...step}
                        position="top"
                    />
                ))}
            </div>

            {/* ================= DESKTOP ================= */}

            <div className="relative hidden lg:block">

                {/* ---------- TOP ROW ---------- */}

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{
                        staggerChildren: 0.12,
                    }}
                    className="
                        grid
                        grid-cols-3
                        gap-16
                    "
                >
                    {topSteps.map((step) => (
                        <ProcessMilestone
                            key={step.id}
                            {...step}
                            position="top"
                        />
                    ))}
                </motion.div>

                {/* ---------- ENGINEERING SPINE ---------- */}

                <div
                    className="
                        relative
                        my-10
                        h-24
                    "
                >
                    {/* Main Line */}

                    <div
                        className="
                            absolute
                            left-0
                            right-0
                            top-1/2
                            h-px
                            -translate-y-1/2
                            bg-[#DCE8D6]
                        "
                    />

                    {/* Connectors */}

                    <div className="grid h-full grid-cols-3">

                        {[0, 1, 2].map((item) => (
                            <div
                                key={item}
                                className="
                                    relative
                                    flex
                                    justify-center
                                "
                            >
                                {/* Upper Connector */}

                                <div
                                    className="
                                        absolute
                                        top-0
                                        h-10
                                        w-px
                                        bg-[#DCE8D6]
                                    "
                                />

                                {/* Node */}

                                <div
                                    className="
                                        absolute
                                        top-1/2
                                        h-5
                                        w-5
                                        -translate-y-1/2
                                        rounded-full
                                        border-4
                                        border-white
                                        bg-[#93C83F]
                                        shadow-[0_4px_12px_rgba(11,79,61,.15)]
                                    "
                                />

                                {/* Lower Connector */}

                                <div
                                    className="
                                        absolute
                                        bottom-0
                                        h-10
                                        w-px
                                        bg-[#DCE8D6]
                                    "
                                />
                            </div>
                        ))}

                    </div>

                </div>

                {/* ---------- BOTTOM ROW ---------- */}

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{
                        staggerChildren: 0.12,
                        delayChildren: 0.15,
                    }}
                    className="
                        grid
                        grid-cols-3
                        gap-16
                    "
                >
                    {bottomSteps.map((step) => (
                        <ProcessMilestone
                            key={step.id}
                            {...step}
                            position="bottom"
                        />
                    ))}
                </motion.div>

            </div>
        </>
    );
}
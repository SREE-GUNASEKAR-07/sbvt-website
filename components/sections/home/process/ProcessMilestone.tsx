"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ProcessMilestoneProps {
    step: string;
    title: string;
    description: string;
    icon: LucideIcon;
    position: "top" | "bottom";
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

export default function ProcessMilestone({
    step,
    title,
    description,
    icon: Icon,
    position,
}: ProcessMilestoneProps) {
    const isTop = position === "top";

    return (
        <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
        >
            {isTop ? (
                <>
                    {/* Step */}

                    <span
                        className="
                            text-xs
                            font-bold
                            tracking-[0.3em]
                            text-[#93C83F]
                        "
                    >
                        {step}
                    </span>

                    {/* Icon */}

                    <div
                        className="
                            mt-2
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-[#93C83F]/20
                            bg-white
                            shadow-[0_8px_20px_rgba(11,79,61,.06)]
                        "
                    >
                        <Icon
                            size={26}
                            className="text-[#0B4F3D]"
                        />
                    </div>

                    {/* Title */}

                    <h3
                        className="
                            mt-3
                            text-xl
                            font-bold
                            text-[#081C15]
                        "
                    >
                        {title}
                    </h3>

                    {/* Description */}

                    <p
                        className="
                            mt-2
                            max-w-60
                            text-sm
                            leading-6
                            text-[#69737B]
                        "
                    >
                        {description}
                    </p>
                </>
            ) : (
                <>
                    {/* Title */}

                    <h3
                        className="
                            text-xl
                            font-bold
                            text-[#081C15]
                        "
                    >
                        {title}
                    </h3>

                    {/* Description */}

                    <p
                        className="
                            mt-2
                            max-w-60
                            text-sm
                            leading-6
                            text-[#69737B]
                        "
                    >
                        {description}
                    </p>

                    {/* Icon */}

                    <div
                        className="
                            mt-3
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-[#93C83F]/20
                            bg-white
                            shadow-[0_8px_20px_rgba(11,79,61,.06)]
                        "
                    >
                        <Icon
                            size={26}
                            className="text-[#0B4F3D]"
                        />
                    </div>

                    {/* Step */}

                    <span
                        className="
                            mt-2
                            text-xs
                            font-bold
                            tracking-[0.3em]
                            text-[#93C83F]
                        "
                    >
                        {step}
                    </span>
                </>
            )}
        </motion.div>
    );
}
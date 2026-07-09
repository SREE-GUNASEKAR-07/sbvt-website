"use client";

import { motion } from "framer-motion";
import { Building2, Quote, Star } from "lucide-react";

interface TestimonialCardProps {
    name: string;
    designation: string;
    company: string;
    industry: string;
    rating: number;
    review: string;
}

export default function TestimonialCard({
    name,
    designation,
    company,
    industry,
    rating,
    review,
}: TestimonialCardProps) {
    return (
        <motion.article
            whileHover={{
                y: -6,
            }}
            transition={{
                duration: 0.35,
            }}
            className="
                group
                relative
                w-95
                shrink-0
                overflow-hidden
                rounded-3xl
                border
                border-[#E7ECE8]
                bg-white
                p-4
                shadow-[0_10px_30px_rgba(11,79,61,.06)]
                transition-all
                duration-500
                hover:border-[#93C83F]/40
                hover:shadow-[0_24px_60px_rgba(11,79,61,.12)]
            "
        >
            {/* Quote Watermark */}

            <Quote
                size={110}
                strokeWidth={1}
                className="
                    absolute
                    -right-5
                    -top-5
                    text-[#EEF7E3]
                    transition-colors
                    duration-500
                    group-hover:text-[#E5F5CC]
                "
            />

            {/* Rating */}

            <div className="relative z-10 flex gap-1">
                {Array.from({ length: rating }).map((_, index) => (
                    <Star
                        key={index}
                        size={16}
                        fill="currentColor"
                        className="text-[#F5B301]"
                    />
                ))}
            </div>

            {/* Review */}

            <blockquote
                className="
                    relative
                    z-10
                    mt-6
                    text-[16px]
                    leading-8
                    text-[#4F5C57]
                "
            >
                “{review}”
            </blockquote>

            {/* Divider */}

            <div className="my-7 h-px bg-[#EEF2EE]" />

            {/* Client */}

            <div className="flex items-start gap-4">
                <div
                    className="
            flex
            h-12
            w-12
            shrink-0
            items-center
            justify-center
            rounded-2xl
            bg-[#EEF7E3]
        "
                >
                    <Building2
                        size={22}
                        className="text-[#0B4F3D]"
                    />
                </div>

                <div className="min-w-0 flex-1">
                    <h4
                        className="
                text-lg
                font-bold
                uppercase
                tracking-wide
                text-[#081C15]
            "
                    >
                        {company}
                    </h4>

                    <p
                        className="
                mt-1
                text-sm
                font-medium
                text-[#0B4F3D]
            "
                    >
                        {designation}
                    </p>

                    <p
                        className="
                text-sm
                text-[#69737B]
            "
                    >
                        {name}
                    </p>
                </div>
            </div>

            {/* Industry */}

            <div className="mt-7">
                <span
                    className="
                        inline-flex
                        items-center
                        rounded-full
                        bg-[#EEF7E3]
                        px-4
                        py-2
                        text-xs
                        font-semibold
                        uppercase
                        tracking-[0.18em]
                        text-[#0B4F3D]
                    "
                >
                    {industry}
                </span>
            </div>

            {/* Accent */}

            <div
                className="
                    absolute
                    bottom-0
                    left-0
                    h-1
                    w-0
                    rounded-r-full
                    bg-[#93C83F]
                    transition-all
                    duration-500
                    group-hover:w-full
                "
            />
        </motion.article>
    );
}
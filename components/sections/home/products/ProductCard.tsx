"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";

interface ProductCardProps {
    title: string;
    description: string;
    image: string;
    icon: LucideIcon;
    slug: string;
}

export default function ProductCard({
    title,
    description,
    image,
    icon: Icon,
    slug,
}: ProductCardProps) {
    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{
                duration: 0.35,
                ease: "easeOut",
            }}
            className="group h-full"
        >
            <Link
                href={`/products/${slug}`}
                className="
                    flex
                    h-full
                    flex-col
                    overflow-hidden
                    rounded-3xl
                    border
                    border-[#E8ECE9]
                    bg-white
                    shadow-[0_10px_30px_rgba(11,79,61,.06)]
                    transition-all
                    duration-500
                    hover:border-[#93C83F]/40
                    hover:shadow-[0_25px_60px_rgba(11,79,61,.12)]
                "
            >
                {/* Image */}

                <div className="relative h-64 overflow-hidden">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="
                            object-cover
                            transition-transform
                            duration-700
                            group-hover:scale-110
                        "
                    />

                    {/* Gradient */}

                    <div
                        className="
                            absolute
                            inset-0
                            bg-linear-to-t
                            from-[#07110D]/30
                            via-transparent
                            to-transparent
                        "
                    />
                </div>

                {/* Content */}

                <div className="relative flex flex-1 flex-col px-7 pb-7">

                    {/* Floating Icon */}

                    <div
                        className="
                            -mt-8
                            mb-6
                            flex
                            h-16
                            w-16
                            items-center
                            justify-center
                            rounded-full
                            border-4
                            border-white
                            bg-[#93C83F]
                            shadow-lg
                            transition-all
                            duration-300
                            group-hover:scale-110
                            group-hover:bg-[#0B4F3D]
                        "
                    >
                        <Icon
                            size={28}
                            className="text-white"
                        />
                    </div>

                    {/* Title */}

                    <h3
                        className="
                            text-2xl
                            font-bold
                            leading-tight
                            text-[#081C15]
                        "
                    >
                        {title}
                    </h3>

                    {/* Description */}

                    <p
                        className="
                            mt-4
                            flex-1
                            text-[15px]
                            leading-7
                            text-[#69737B]
                        "
                    >
                        {description}
                    </p>

                    {/* Footer */}

                    <div
                        className="
                            mt-8
                            flex
                            items-center
                            justify-between
                            border-t
                            border-[#EEF2EE]
                            pt-5
                        "
                    >
                        <span
                            className="
                                text-sm
                                font-semibold
                                text-[#0B4F3D]
                            "
                        >
                            View Details
                        </span>

                        <div
                            className="
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-full
                                bg-[#EEF7E3]
                                transition-all
                                duration-300
                                group-hover:bg-[#93C83F]
                            "
                        >
                            <ArrowRight
                                size={18}
                                className="
                                    text-[#0B4F3D]
                                    transition-all
                                    duration-300
                                    group-hover:translate-x-1
                                    group-hover:text-white
                                "
                            />
                        </div>
                    </div>

                </div>
            </Link>
        </motion.div>
    );
}
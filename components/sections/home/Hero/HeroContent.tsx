"use client";

import { FaLeaf } from "react-icons/fa6";
import { HeroSlide } from "@/data/hero";
import HeroButtons from "./HeroButtons";

interface HeroContentProps {
    slide: HeroSlide;
}

export default function HeroContent({
    slide,
}: HeroContentProps) {
    return (
        <div className="max-w-3xl">

            {/* Badge */}

            <div
                className="
    inline-flex
    items-center
    gap-2
    rounded-full
    border
    border-[#93C83F]/30
    bg-white/5
    px-4
    py-1.5
    backdrop-blur-md
  "
            >
                <FaLeaf className="text-[#93C83F] text-sm" />

                <span
                    className="
            text-[11px]
            font-semibold
            uppercase
            tracking-[0.18em]
            text-[#93C83F]
        "
                >
                    {slide.badge}
                </span>
            </div>

            {/* Heading */}

            <h1
                className="
        mt-6
        max-w-3xl
        text-[52px]
        font-extrabold
        leading-[1.02]
        tracking-[-0.04em]
        text-white
        md:text-[64px]
        lg:text-[72px]
    "
            >
                {slide.title}

                <br />
                <span className="text-[#93C83F]">
                    {slide.highlight}
                </span>

                <br />

                {slide.subtitle}
            </h1>

            {/* Description */}

            <p
                className="
        mt-6
        max-w-xl
        text-[17px]
        leading-8
        text-white/70
    "
            >
                {slide.description}
            </p>

            {/* Buttons */}

            <div className="mt-8">
                <HeroButtons
                    primary={slide.primaryButton}
                    secondary={slide.secondaryButton}
                />
            </div>

        </div>
    );
}
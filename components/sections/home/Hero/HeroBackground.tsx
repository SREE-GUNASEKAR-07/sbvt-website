import Image from "next/image";
import clsx from "clsx";

import type { HeroSlide } from "@/data/hero";

interface HeroBackgroundProps {
    slides: HeroSlide[];
    currentSlide: number;
}

export default function HeroBackground({
    slides,
    currentSlide,
}: HeroBackgroundProps) {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">

            {slides.map((slide, index) => {

                const active = index === currentSlide;

                return (
                    <div
                        key={slide.id}
                        className={clsx(
                            "absolute inset-0 transition-all duration-[1500ms] ease-in-out",
                            active
                                ? "opacity-100 scale-100"
                                : "opacity-0 scale-110"
                        )}
                    >
                        <Image
                            src={slide.backgroundImage}
                            alt={slide.title}
                            fill
                            priority={index === 0}
                            quality={100}
                            sizes="100vw"
                            className="object-cover object-center select-none pointer-events-none"
                        />
                    </div>
                );
            })}

            {/* Main Overlay */}

            <div
                className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-[#07110D]/92
                    via-[#07110D]/65
                    to-[#07110D]/20
                "
            />

            {/* Top */}

            <div
                className="
                    absolute
                    inset-0
                    bg-gradient-to-b
                    from-black/20
                    via-transparent
                    to-transparent
                "
            />

            {/* Bottom */}

            <div
                className="
                    absolute
                    inset-x-0
                    bottom-0
                    h-72
                    bg-gradient-to-t
                    from-[#07110D]
                    via-[#07110D]/50
                    to-transparent
                "
            />
        </div>
    );
}
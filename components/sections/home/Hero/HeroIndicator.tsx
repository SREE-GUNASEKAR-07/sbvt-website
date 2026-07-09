"use client";

interface HeroIndicatorProps {
    total: number;
    currentSlide: number;
    onChange: (index: number) => void;
}

export default function HeroIndicator({
    total,
    currentSlide,
    onChange,
}: HeroIndicatorProps) {
    return (
        <div
            className="
                absolute
                left-10
                top-1/2
                z-30
                hidden
                -translate-y-1/2
                xl:flex
                flex-col
                items-center
                gap-6
            "
        >
            {Array.from({ length: total }).map((_, index) => {
                const isActive = index === currentSlide;

                return (
                    <button
                        key={index}
                        type="button"
                        aria-label={`Go to slide ${index + 1}`}
                        onClick={() => onChange(index)}
                        className="group flex flex-col items-center outline-none"
                    >
                        {/* Number */}

                        <span
                            className={`
                                text-xs
                                font-semibold
                                tracking-[0.35em]
                                transition-all
                                duration-300
                                ${isActive
                                    ? "text-[#93C83F]"
                                    : "text-white/40 group-hover:text-white"
                                }
                            `}
                        >
                            {(index + 1).toString().padStart(2, "0")}
                        </span>

                        {/* Indicator */}

                        <span
                            className={`
                                mt-3
                                w-[2px]
                                rounded-full
                                transition-all
                                duration-500
                                ${isActive
                                    ? "h-14 bg-[#93C83F]"
                                    : "h-10 bg-white/25 group-hover:bg-white/60"
                                }
                            `}
                        />
                    </button>
                );
            })}
        </div>
    );
}
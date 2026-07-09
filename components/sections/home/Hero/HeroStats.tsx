import { heroStats } from "@/data/hero";
import CountUp from "./CountUp";

export default function HeroStats() {
    return (
        <section className="relative z-30">
            <div
                className="
                    grid
                    grid-cols-2
                    lg:grid-cols-4
                    overflow-hidden
                    rounded-2xl
                    border
                    border-white/10
                    bg-[#0A1814]/75
                    backdrop-blur-2xl
                    shadow-[0_25px_60px_rgba(0,0,0,.25)]
                "
            >
                {heroStats.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.label}
                            className="
                                group
                                flex
                                items-center
                                gap-5
                                border-r
                                border-white/10
                                p-7
                                transition-all
                                duration-300
                                last:border-r-0
                                hover:bg-white/[0.03]
                            "
                        >
                            {/* Icon */}

                            <div
                                className="
                                    flex
                                    h-14
                                    w-14
                                    items-center
                                    justify-center
                                    rounded-xl
                                    bg-[#93C83F]/15
                                    ring-1
                                    ring-[#93C83F]/20
                                    transition-all
                                    duration-300
                                    group-hover:bg-[#93C83F]
                                "
                            >
                                <Icon
                                    className="
                                        h-6
                                        w-6
                                        text-[#93C83F]
                                        transition-colors
                                        duration-300
                                        group-hover:text-[#07110D]
                                    "
                                />
                            </div>

                            {/* Content */}

                            <div>
                                <h3
                                    className="
                                        text-4xl
                                        font-extrabold
                                        tracking-tight
                                        text-white
                                    "
                                >
                                    <CountUp
                                        end={item.value}
                                        suffix={item.suffix}
                                    />
                                </h3>

                                <p
                                    className="
                                        mt-1
                                        text-sm
                                        font-medium
                                        text-white/65
                                    "
                                >
                                    {item.label}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
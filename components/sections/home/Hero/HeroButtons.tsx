import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroButton {
    label: string;
    href: string;
}

interface HeroButtonsProps {
    primary: HeroButton;
    secondary: HeroButton;
}

export default function HeroButtons({
    primary,
    secondary,
}: HeroButtonsProps) {
    return (
        <div className="flex flex-col gap-4 sm:flex-row">

            {/* Primary Button */}

            <Link
                href={primary.href}
                className="
                    group
                    inline-flex
                    h-14
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    bg-[#93C83F]
                    px-8
                    text-base
                    font-semibold
                    text-[#07110D]
                    shadow-[0_15px_40px_rgba(147,200,63,.25)]
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-[#A8D94F]
                    hover:shadow-[0_20px_45px_rgba(147,200,63,.45)]
                "
            >
                {primary.label}

                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            </Link>

            {/* Secondary Button */}

            <Link
                href={secondary.href}
                className="
                    group
                    inline-flex
                    h-14
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    border
                    border-white/20
                    bg-white/5
                    px-8
                    text-base
                    font-semibold
                    text-white
                    backdrop-blur-md
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-[#93C83F]
                    hover:bg-white/10
                "
            >
                {secondary.label}

                <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
            </Link>

        </div>
    );
}
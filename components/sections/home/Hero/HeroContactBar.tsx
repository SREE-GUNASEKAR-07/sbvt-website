"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const contacts = [
    {
        icon: Phone,
        href: "tel:+912532318455",
        label: "Call Us",
    },
    {
        icon: Mail,
        href: "mailto:info@sbvt.co.in",
        label: "Email Us",
    },
    {
        icon: MapPin,
        href: "/contact",
        label: "Visit Us",
    },
];

export default function HeroContactBar() {
    return (
        <div className="absolute right-8 top-1/2 z-30 hidden -translate-y-1/2 xl:flex">

            <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">

                {contacts.map(({ icon: Icon, href, label }) => (
                    <Link
                        key={label}
                        href={href}
                        aria-label={label}
                        className="
              group
              relative
              flex
              h-16
              w-16
              items-center
              justify-center
              border-b
              border-white/10
              transition-all
              duration-300
              last:border-b-0
              hover:bg-primary
            "
                    >
                        <Icon
                            size={20}
                            className="
                text-white
                transition-all
                duration-300
                group-hover:scale-110
                group-hover:text-[#081C15]
              "
                        />

                        {/* Tooltip */}

                        <span
                            className="
                pointer-events-none
                absolute
                right-20
                whitespace-nowrap
                rounded-lg
                bg-[#081C15]
                px-3
                py-2
                text-sm
                font-medium
                text-white
                opacity-0
                shadow-xl
                transition-all
                duration-300
                group-hover:translate-x-0
                group-hover:opacity-100
              "
                        >
                            {label}
                        </span>
                    </Link>
                ))}

            </div>

        </div>
    );
}
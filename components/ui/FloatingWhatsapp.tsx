"use client";

import Link from "next/link";
import { RiWhatsappFill } from "react-icons/ri";

export default function FloatingWhatsapp() {
    return (
        <Link
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="
                fixed
                bottom-8
                right-8
                z-999
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-full
                bg-[#25D366]
                text-white
                shadow-xl
                transition-all
                duration-300
                hover:scale-110
                hover:shadow-[0_0_35px_rgba(37,211,102,0.55)]
                active:scale-95
            "
        >
            <RiWhatsappFill className="text-4xl" />
        </Link>
    );
}
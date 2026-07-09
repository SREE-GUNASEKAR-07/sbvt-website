"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, ChevronDown } from "lucide-react";

const navItems = [
    {
        title: "Home",
        href: "/",
    },
    {
        title: "Products",
        href: "/products",
        dropdown: true,
    },
    {
        title: "Careers",
        href: "/careers",
    },
    {
        title: "About Us",
        href: "/about",
    },
    {
        title: "Contact",
        href: "/contact",
    },
];

export default function Navbar() {
    const pathname = usePathname();

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={clsx(
                "fixed inset-x-0 top-0 z-50 transition-all duration-500",
                scrolled
                    ? "bg-white shadow-xl backdrop-blur-md"
                    : "bg-transparent"
            )}
        >
            <div
                className={clsx(
                    "container-custom flex items-center justify-between transition-all duration-500",
                    scrolled ? "h-19.5" : "h-24"
                )}
            >
                {/* Logo */}

                <Link href="/" className="shrink-0">
                    <Image
                        src="/sbvt-logo.png"
                        alt="SBVT"
                        width={170}
                        height={60}
                        priority
                        className="w-auto h-auto"
                    />
                </Link>

                {/* Navigation */}

                <nav className="hidden lg:flex items-center gap-12">
                    {navItems.map((item) => {
                        const active = pathname === item.href;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className={clsx(
                                    "group relative flex items-center gap-1 text-[15px] font-semibold transition-colors duration-300",
                                    scrolled
                                        ? "text-[#1F2937] hover:text-[#93C83F]"
                                        : "text-white hover:text-[#93C83F]"
                                )}
                            >
                                {item.title}

                                {item.dropdown && (
                                    <ChevronDown
                                        size={16}
                                        className="transition-transform group-hover:rotate-180"
                                    />
                                )}

                                <span
                                    className={clsx(
                                        "absolute -bottom-2 left-0 h-0.5 rounded-full bg-[#93C83F] transition-all duration-300",
                                        active ? "w-full" : "w-0 group-hover:w-full"
                                    )}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* CTA */}

                <Link
                    href="/contact"
                    className={clsx(
                        "group hidden lg:flex items-center gap-2 rounded-xl px-7 py-3.5 text-[15px] font-semibold transition-all duration-300",
                        scrolled
                            ? "bg-[#0B4F3D] text-white hover:bg-[#93C83F] hover:text-[#07110D]"
                            : "bg-[#0B4F3D] text-white hover:bg-[#93C83F] hover:text-[#07110D]"
                    )}
                >
                    Get A Quote

                    <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>
            </div>
        </header>
    );
}
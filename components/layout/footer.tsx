import Image from "next/image";
import Link from "next/link";

import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa6";

const quickLinks = [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Careers", href: "/careers" },
    { title: "Contact Us", href: "/contact" },
];

const products = [
    "Dust Collection System",
    "Fume Exhaust System",
    "Wet Scrubber",
    "Dry Scrubber",
    "Industrial Blowers",
];

const socials = [
    { icon: FaFacebookF, href: "#" },
    { icon: FaLinkedinIn, href: "#" },
    { icon: FaYoutube, href: "#" },
    { icon: FaInstagram, href: "#" },
];

export default function Footer() {
    return (
        <footer className="relative border-t border-white/10 bg-linear-to-b from-[#0D1A16] to-[#081C15] text-white">

            <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

                <div className="grid gap-10 lg:grid-cols-5">

                    {/* Company */}

                    <div className="lg:pr-8 lg:border-r lg:border-white/10">

                        <Image
                            src="/logo.png"
                            alt="SBVT"
                            width={185}
                            height={60}
                            priority
                        />

                        <p className="mt-6 text-sm leading-7 text-gray-400">
                            SBVT Environmental Engineers is a leading manufacturer of air
                            pollution control systems committed to quality, innovation and
                            sustainability.
                        </p>

                    </div>

                    {/* Quick Links */}

                    <div className="lg:px-6 lg:border-r lg:border-white/10">

                        <h3 className="mb-6 text-lg font-semibold">
                            Quick Links
                        </h3>

                        <ul className="space-y-4">

                            {quickLinks.map((item) => (
                                <li key={item.title}>
                                    <Link
                                        href={item.href}
                                        className="group flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:text-[#8BC34A]"
                                    >
                                        <ArrowRight
                                            size={14}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />

                                        {item.title}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Products */}

                    <div className="lg:px-6 lg:border-r lg:border-white/10">

                        <h3 className="mb-6 text-lg font-semibold">
                            Products
                        </h3>

                        <ul className="space-y-4">

                            {products.map((item) => (
                                <li key={item}>
                                    <Link
                                        href="/products"
                                        className="group flex items-center gap-2 text-sm text-gray-400 transition-all duration-300 hover:text-[#8BC34A]"
                                    >
                                        <ArrowRight
                                            size={14}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />

                                        {item}
                                    </Link>
                                </li>
                            ))}

                        </ul>

                    </div>

                    {/* Contact */}

                    <div className="lg:px-6 lg:border-r lg:border-white/10">

                        <h3 className="mb-6 text-lg font-semibold">
                            Contact Info
                        </h3>

                        <div className="space-y-5">

                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
                                    <MapPin
                                        size={16}
                                        className="text-[#8BC34A]"
                                    />
                                </div>

                                <p className="text-sm leading-6 text-gray-400">
                                    Plot No. E-136,
                                    MIDC,
                                    Ambernath (West),
                                    Maharashtra,
                                    India
                                </p>

                            </div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
                                    <Phone
                                        size={16}
                                        className="text-[#8BC34A]"
                                    />
                                </div>

                                <span className="text-sm text-gray-400">
                                    +91 253 2318455
                                </span>

                            </div>

                            <div className="flex items-center gap-3">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5">
                                    <Mail
                                        size={16}
                                        className="text-[#8BC34A]"
                                    />
                                </div>

                                <span className="text-sm text-gray-400">
                                    info@sbvt.co.in
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Social */}

                    <div className="lg:pl-6">

                        <h3 className="mb-6 text-lg font-semibold">
                            Follow Us
                        </h3>

                        <div className="flex gap-4">

                            {socials.map(({ icon: Icon, href }, index) => (
                                <Link
                                    key={index}
                                    href={href}
                                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#8BC34A] hover:bg-[#8BC34A] hover:text-[#081C15]"
                                >
                                    <Icon size={18} />
                                </Link>
                            ))}

                        </div>

                    </div>

                </div>

                {/* Bottom */}

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-gray-500 md:flex-row">

                    <p>
                        © {new Date().getFullYear()} SBVT Environmental Engineers.
                        All Rights Reserved.
                    </p>

                    <div className="flex items-center gap-6">

                        <Link
                            href="/privacy-policy"
                            className="transition hover:text-white"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/terms-and-conditions"
                            className="transition hover:text-white"
                        >
                            Terms & Conditions
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
}
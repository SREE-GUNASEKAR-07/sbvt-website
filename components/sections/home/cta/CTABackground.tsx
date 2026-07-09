import Image from "next/image";

export default function CTABackground() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            {/* Background Image */}

            <div className="absolute inset-0">
                <Image
                    src="/cta-img.png"
                    alt="CTA Background"
                    fill
                    priority
                    className="object-cover scale-105"
                />
            </div>

            {/* Decorative Image */}


            {/* Soft Green Tint */}

            <div
                className="
                    absolute
                    inset-0
                    bg-linear-to-r
                    from-[#07110D]/80
                    via-[#07110D]/55
                    to-[#07110D]/40
                "
            />

            {/* Right Side Natural Glow */}

            <div
                className="
                    absolute
                    -right-20
                    top-1/2
                    h-75
                    w-75
                    -translate-y-1/2
                    rounded-full
                    bg-[#93C83F]/20
                    blur-[100px]
                "
            />

            {/* Left Side Green Ambient Light */}

            <div
                className="
                    absolute
                    -left-20
                    bottom-0
                    h-62.5
                    w-62.5
                    rounded-full
                    bg-[#0B4F3D]/40
                    blur-[90px]
                "
            />

            {/* Noise */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.08]
                    bg-[url('/images/noise.png')]
                "
            />
        </div>
    );
}

// export default function CTABackground() {
//     return (
//         <div
//             className="
//                 absolute
//                 inset-0
//                 overflow-hidden
//             "
//         >
//             {/* Background Image */}

//             <div
//                 className="
//                     absolute
//                     inset-0
//                     bg-[url('/images/cta-bg.jpg')]
//                     bg-cover
//                     bg-center
//                     scale-105
//                 "
//             />


//             {/* Soft Green Tint */}

//             <div
//                 className="
//                     absolute
//                     inset-0
//                     bg-linear-to-r
//                     from-[#07110D]/80
//                     via-[#07110D]/55
//                     to-[#07110D]/40
//                 "
//             />


//             {/* Right Side Natural Glow */}

//             <div
//                 className="
//                     absolute
//                     -right-20
//                     top-1/2
//                     h-75
//                     w-75
//                     -translate-y-1/2
//                     rounded-full
//                     bg-[#93C83F]/20
//                     blur-[100px]
//                 "
//             />


//             {/* Left Side Green Ambient Light */}

//             <div
//                 className="
//                     absolute
//                     -left-20
//                     bottom-0
//                     h-62.5
//                     w-62.5
//                     rounded-full
//                     bg-[#0B4F3D]/40
//                     blur-[90px]
//                 "
//             />


//             {/* Subtle Noise Texture */}

//             <div
//                 className="
//                     absolute
//                     inset-0
//                     opacity-[0.08]
//                     bg-[url('/images/noise.png')]
//                 "
//             />
//         </div>
//     );
// }
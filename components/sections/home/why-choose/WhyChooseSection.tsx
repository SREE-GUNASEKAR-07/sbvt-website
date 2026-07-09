import WhyChooseGrid from "./WhyChooseGrid";
import WhyChooseHeader from "./WhyChooseHeader";

export default function WhyChooseSection() {
    return (
        <section
            className="
                relative
                overflow-hidden
                bg-[#07110D]
                py-16
                lg:py-20
            "
        >
            {/* Background Gradient */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top,#0B4F3D_0%,#07110D_72%)]
                "
            />

            {/* Grid Pattern */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.035]
                    [background-image:
                    linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),
                    linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)]
                    bg-size-[65px_65px]
                "
            />

            {/* Left Glow */}

            <div
                className="
                    absolute
                    -left-40
                    top-1/2
                    h-80
                    w-80
                    -translate-y-1/2
                    rounded-full
                    bg-[#93C83F]/10
                    blur-[140px]
                "
            />

            {/* Right Glow */}

            <div
                className="
                    absolute
                    -right-40
                    top-0
                    h-72
                    w-72
                    rounded-full
                    bg-[#0B4F3D]/40
                    blur-[160px]
                "
            />

            {/* Content */}

            <div className="container-custom relative z-10">

                <WhyChooseHeader />

                <div className="mt-12 lg:mt-14">
                    <WhyChooseGrid />
                </div>

            </div>
        </section>
    );
}
import IndustriesPanel from "./IndustriesPanel";

export default function IndustriesSection() {
    return (
        <section
            className="
                relative
                overflow-hidden
                bg-white
                py-24
                lg:py-32
            "
        >
            {/* Background Gradient */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top,#F8FBF7_0%,#FFFFFF_72%)]
                "
            />

            {/* Engineering Grid */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.03]
                    [background-image:
                        linear-gradient(rgba(11,79,61,.08)_1px,transparent_1px),
                        linear-gradient(90deg,rgba(11,79,61,.08)_1px,transparent_1px)]
                    bg-size-[72px_72px]
                "
            />

            {/* Top Left Glow */}

            <div
                className="
                    absolute
                    -left-40
                    top-20
                    h-105
                    w-105
                    rounded-full
                    bg-[#93C83F]/10
                    blur-[140px]
                "
            />

            {/* Bottom Right Glow */}

            <div
                className="
                    absolute
                    -right-40
                    bottom-10
                    h-120
                    w-120
                    rounded-full
                    bg-[#0B4F3D]/6
                    blur-[170px]
                "
            />

            {/* Decorative Ring */}

            <div
                className="
                    absolute
                    right-10
                    top-16
                    h-64
                    w-64
                    rounded-full
                    border
                    border-[#93C83F]/10
                "
            />

            <div
                className="
                    absolute
                    right-20
                    top-26
                    h-44
                    w-44
                    rounded-full
                    border
                    border-[#0B4F3D]/8
                "
            />

            {/* Content */}

            <div className="container-custom relative z-10">
                <IndustriesPanel />
            </div>
        </section>
    );
}
import ProcessPanel from "./ProcessPanel";

export default function ProcessSection() {
    return (
        <section
            className="
                relative
                overflow-hidden
                bg-[#F8FBF7]
                py-24
                lg:py-32
            "
        >
            {/* Background Gradient */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_center,#FFFFFF_0%,#F8FBF7_70%,#F3F8F1_100%)]
                "
            />

            {/* Engineering Grid */}

            <div
                className="
                    absolute
                    inset-0
                    opacity-[0.025]
                    [background-image:
                        linear-gradient(rgba(11,79,61,.08)_1px,transparent_1px),
                        linear-gradient(90deg,rgba(11,79,61,.08)_1px,transparent_1px)]
                    bg-size-[72px_72px]
                "
            />

            {/* Top Right Glow */}

            <div
                className="
                    absolute
                    -right-32
                    top-16
                    h-105
                    w-105
                    rounded-full
                    bg-[#93C83F]/10
                    blur-[140px]
                "
            />

            {/* Bottom Left Glow */}

            <div
                className="
                    absolute
                    -left-32
                    bottom-10
                    h-95
                    w-95
                    rounded-full
                    bg-[#0B4F3D]/6
                    blur-[140px]
                "
            />

            {/* Decorative Ring */}

            <div
                className="
                    absolute
                    left-12
                    top-20
                    h-56
                    w-56
                    rounded-full
                    border
                    border-[#93C83F]/10
                "
            />

            <div
                className="
                    absolute
                    left-20
                    top-28
                    h-36
                    w-36
                    rounded-full
                    border
                    border-[#0B4F3D]/8
                "
            />

            {/* Content */}

            <div className="container-custom relative z-10">
                <ProcessPanel />
            </div>
        </section>
    );
}
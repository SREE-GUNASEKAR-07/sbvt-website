import TestimonialMarquee from "./TestimonialMarquee";
import TestimonialsHeader from "./TestimonialsHeader";

interface TestimonialsSectionProps {
    title?: string;
    highlight?: string;
    description?: string;
    background?: "white" | "light";
}

export default function TestimonialsSection({
    title = "Trusted by Industries",
    highlight = "Across India",
    description = "From custom-engineered dust collection systems to turnkey air pollution control solutions, industries across India rely on SBVT for quality, reliability, and long-term engineering support.",
    background = "light",
}: TestimonialsSectionProps) {
    return (
        <section
            className={`
                relative
                overflow-hidden
                py-20
                lg:py-24
                ${
                    background === "light"
                        ? "bg-[#F8FBF7]"
                        : "bg-white"
                }
            `}
        >
            {/* Background */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top,#FFFFFF_0%,transparent_70%)]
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

            {/* Ambient Glow */}

            <div
                className="
                    absolute
                    -left-40
                    top-1/2
                    h-96
                    w-96
                    -translate-y-1/2
                    rounded-full
                    bg-[#93C83F]/10
                    blur-[140px]
                "
            />

            <div
                className="
                    absolute
                    -right-40
                    top-0
                    h-96
                    w-96
                    rounded-full
                    bg-[#0B4F3D]/8
                    blur-[160px]
                "
            />

            {/* Content */}

            <div className="relative z-10">
                <div className="container-custom">
                    <TestimonialsHeader
                        title={title}
                        highlight={highlight}
                        description={description}
                    />
                </div>

                <div className="mt-16 lg:mt-20">
                    <TestimonialMarquee />
                </div>
            </div>
        </section>
    );
}
import CTABackground from "./CTABackground";
import CTAContent from "./CTAContent";


export default function CTASection() {
    return (
        <section className="relative pb-10">
            <div className="container-custom">
                <div
                    className="
                        relative
                        overflow-hidden
                        rounded-[28px]
                        border
                        border-[#0B4F3D]/10
                        shadow-[0_30px_80px_rgba(7,17,13,.18)]
                    "
                >
                    {/* Background */}

                    <CTABackground />

                    {/* Dark Overlay */}

                    <div className="absolute inset-0 bg-[#07110D]/25" />

                    {/* Green Glow */}

                    <div
                        className="
                            absolute
                            inset-0
                            bg-[radial-gradient(circle_at_left,rgba(147,200,63,.12),transparent_45%)]
                        "
                    />

                    {/* Content */}

                    <div className="relative z-10">
                        <CTAContent />
                    </div>
                </div>
            </div>
        </section>
    );
}
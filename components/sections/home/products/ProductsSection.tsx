import ProductCTA from "./ProductCTA";
import ProductGrid from "./ProductGrid";
import ProductsHeader from "./ProductsHeader";


interface ProductsSectionProps {
    title?: string;
    highlight?: string;
    description?: string;
    limit?: number;
    showCTA?: boolean;
    background?: "white" | "light";
}

export default function ProductsSection({
    title = "Advanced Air Pollution Control",
    highlight = "Systems",
    description = "Explore SBVT's complete range of engineered air pollution control systems designed to improve industrial efficiency, environmental compliance, and sustainable operations.",
    limit,
    showCTA = true,
    background = "white",
}: ProductsSectionProps) {
    return (
        <section
            className={`
                relative
                overflow-hidden
                py-20
                lg:py-24
                ${background === "light"
                    ? "bg-[#F8FBF7]"
                    : "bg-white"
                }
            `}
        >
            {/* Background Glow */}

            <div
                className="
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top,#F7FBF4_0%,transparent_65%)]
                "
            />

            {/* Grid Pattern */}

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

            {/* Glow */}

            <div
                className="
                    absolute
                    right-0
                    top-0
                    h-96
                    w-96
                    rounded-full
                    bg-[#93C83F]/10
                    blur-[140px]
                "
            />

            <div className="container-custom relative z-10">

                <ProductsHeader
                    title={title}
                    highlight={highlight}
                    description={description}
                />

                <div className="mt-14">
                    <ProductGrid limit={limit} />
                </div>

                {showCTA && (
                    <div className="mt-14 flex justify-center">
                        <ProductCTA />
                    </div>
                )}

            </div>
        </section>
    );
}
"use client";

import { products } from "@/data/productData";
import ProductCard from "./ProductCard";



interface ProductGridProps {
    limit?: number;
}

export default function ProductGrid({
    limit,
}: ProductGridProps) {
    const visibleProducts = limit
        ? products.slice(0, limit)
        : products;

    return (
        <div
            className="
                grid
                gap-8
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-5
            "
        >
            {visibleProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    {...product}
                />
            ))}
        </div>
    );
}
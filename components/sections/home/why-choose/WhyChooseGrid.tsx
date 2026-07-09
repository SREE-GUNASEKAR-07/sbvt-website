"use client";

import { whyChoose } from "@/data/whyChoose";
import WhyChooseCard from "./WhyChooseCard";

export default function WhyChooseGrid() {
    return (
        <div
            className="
                grid
                gap-6
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-5
            "
        >
            {whyChoose.map((item, index) => (
                <WhyChooseCard
                    key={item.title}
                    index={index}
                    {...item}
                />
            ))}
        </div>
    );
}
"use client";

import { aboutFeatures } from "@/data/about";
import AboutFeatureCard from "./AboutFeatureCard";

export default function AboutFeatures() {
    return (
        <div
            className="
                grid
                w-full
                grid-cols-1
                gap-x-12
                gap-y-12
                md:grid-cols-2
            "
        >
            {aboutFeatures.map((feature) => (
                <AboutFeatureCard
                    key={feature.title}
                    {...feature}
                />
            ))}
        </div>
    );
}
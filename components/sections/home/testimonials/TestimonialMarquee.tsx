"use client";

import { testimonials } from "@/data/testimonialData";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialMarquee() {
    // Duplicate testimonials for seamless infinite scrolling
    const marqueeTestimonials = [...testimonials, ...testimonials];

    return (
        <div className="relative overflow-hidden">
            {/* Left Fade */}

            <div
                className="
                    pointer-events-none
                    absolute
                    left-0
                    top-0
                    z-20
                    h-full
                    w-24
                    bg-gradient-to-r
                    from-[#F8FBF7]
                    to-transparent
                "
            />

            {/* Right Fade */}

            <div
                className="
                    pointer-events-none
                    absolute
                    right-0
                    top-0
                    z-20
                    h-full
                    w-24
                    bg-gradient-to-l
                    from-[#F8FBF7]
                    to-transparent
                "
            />

            {/* Marquee */}

            <div className="group">
                <div
                    className="
                        flex
                        w-max
                        gap-8
                        py-4
                        animate-testimonial-marquee
                        group-hover:[animation-play-state:paused]
                    "
                >
                    {marqueeTestimonials.map((testimonial, index) => (
                        <TestimonialCard
                            key={`${testimonial.name}-${index}`}
                            {...testimonial}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
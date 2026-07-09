"use client";

import { useEffect, useState } from "react";

import { heroSlides } from "@/data/hero";

import HeroBackground from "./HeroBackground";
import HeroContactBar from "./HeroContactBar";
import HeroContent from "./HeroContent";
import HeroIndicator from "./HeroIndicator";

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) =>
                prev === heroSlides.length - 1 ? 0 : prev + 1
            );
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden">

            <HeroBackground
                slides={heroSlides}
                currentSlide={currentSlide}
            />

            <HeroIndicator
                total={heroSlides.length}
                currentSlide={currentSlide}
                onChange={setCurrentSlide}
            />

            <HeroContactBar />

            <div className="container-custom relative z-20 flex min-h-screen items-center pt-28 pb-24">

                <HeroContent
                    slide={heroSlides[currentSlide]}
                />

            </div>

        </section>
    );
}
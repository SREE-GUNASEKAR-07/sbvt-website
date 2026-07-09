"use client";

import { industries } from "@/data/industryData";
import { motion } from "framer-motion";
import IndustryCard from "./IndustryCard";


const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};

export default function IndustryGrid() {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.15,
            }}
            className="
                grid
                grid-cols-1
                gap-6
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-4
            "
        >
            {industries.map((industry) => (
                <IndustryCard
                    key={industry.title}
                    {...industry}
                />
            ))}
        </motion.div>
    );
}
export interface Testimonial {
    name: string;
    designation: string;
    company: string;
    industry: string;
    rating: number;
    review: string;
}

export const testimonials: Testimonial[] = [
    {
        name: "R. Kumar",
        designation: "Plant Manager",
        company: "ABC Steel Industries",
        industry: "Steel Manufacturing",
        rating: 5,
        review:
            "SBVT delivered a high-performance bag filter system that significantly reduced dust emissions while improving operational efficiency. Their engineering team was highly professional from design to commissioning.",
    },
    {
        name: "S. Prakash",
        designation: "Production Head",
        company: "Green Cement Pvt. Ltd.",
        industry: "Cement Industry",
        rating: 5,
        review:
            "The cyclone dust collection system exceeded our expectations. Installation was completed on schedule, and the after-sales support has been excellent.",
    },
    {
        name: "A. Rajesh",
        designation: "Operations Manager",
        company: "Prime Chemicals",
        industry: "Chemical Processing",
        rating: 5,
        review:
            "SBVT engineered a customized wet scrubber solution tailored to our process requirements. The system has been reliable and compliant with environmental regulations.",
    },
    {
        name: "V. Narayanan",
        designation: "Factory Head",
        company: "Southern Foundries",
        industry: "Foundry",
        rating: 5,
        review:
            "Their team understood our challenges from day one. The pollution control system has improved workplace conditions and reduced maintenance costs considerably.",
    },
    {
        name: "M. Senthil",
        designation: "Technical Director",
        company: "Universal Textiles",
        industry: "Textile Manufacturing",
        rating: 5,
        review:
            "From consultation to installation, the entire project was executed with precision. SBVT continues to provide dependable technical support whenever required.",
    },
    {
        name: "K. Srinivasan",
        designation: "Maintenance Manager",
        company: "Metro Engineering Works",
        industry: "Heavy Engineering",
        rating: 5,
        review:
            "The quality of fabrication and attention to detail were outstanding. We highly recommend SBVT for industrial air pollution control solutions.",
    },
];
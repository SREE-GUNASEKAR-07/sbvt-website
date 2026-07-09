import AboutSection from "@/components/sections/home/about/AboutSection";
import CTASection from "@/components/sections/home/cta/CTASection";
import Hero from "@/components/sections/home/Hero/Hero";
import HeroStats from "@/components/sections/home/Hero/HeroStats";
import IndustriesSection from "@/components/sections/home/industries/IndustriesSection";
import ProcessSection from "@/components/sections/home/process/ProcessSection";
import ProductsSection from "@/components/sections/home/products/ProductsSection";
import TestimonialsSection from "@/components/sections/home/testimonials/TestimonialsSection";
import WhyChooseSection from "@/components/sections/home/why-choose/WhyChooseSection";


export default function HomePage() {
  return (
    <>

      <main className="overflow-hidden">
        <section className="relative min-h-screen">
          <Hero />
        </section>

        <section className="relative -mt-15 z-30">
          <div className="container-custom">
            <HeroStats />
          </div>
        </section>

        <AboutSection />
        <IndustriesSection />
        <ProcessSection />
        <ProductsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        {/* <FAQSection /> */}
        <CTASection />
      </main>

    </>
  );
}
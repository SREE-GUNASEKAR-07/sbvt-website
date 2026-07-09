import AboutContent from "./AboutContent";
import AboutFeatures from "./AboutFeatures";

export default function AboutSection() {
    return (
        <section className="section-padding bg-white">
            <div className="container-custom">
                <div className="grid items-start gap-20 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <AboutContent />
                    </div>

                    <div className="lg:col-span-7 mt-20">
                        <AboutFeatures />
                    </div>
                </div>
            </div>
        </section>
    );
}
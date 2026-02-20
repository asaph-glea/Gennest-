import SectionTitle from "@/components/section-title";
import { PaletteIcon, MonitorSmartphoneIcon, ClapperboardIcon, SparklesIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Features() {

    const refs = useRef([]);

    const featuresData = [
        {
            icon: PaletteIcon,
            title: "No designers or editors needed",
            description: "Produce stunning creatives without hiring a professional team.",
        },
        {
            icon: MonitorSmartphoneIcon,
            title: "Ad-ready formats for all platforms",
            description: "Generate automatically sized images for Meta, TikTok, Google, and more.",
        },
        {
            icon: ClapperboardIcon,
            title: "Image → video in one click",
            description: "Easily animate your best ad images into high-performing video ads.",
        },
        {
            icon: SparklesIcon,
            title: "Built for everyone",
            description: "The perfect tool for creators, e-commerce brands, and marketing agencies.",
        }
    ];

    return (
        <section className="mt-32">
            <SectionTitle
                title="Supercharge your ad creation"
                description="Everything you need to produce professional creatives at scale."
            />

            <div className="flex flex-wrap items-center justify-center gap-6 mt-10 px-6">
                {featuresData.map((feature, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (refs.current[index] = el)}
                        className="hover:-translate-y-0.5 p-6 rounded-xl space-y-4 glass max-w-72 w-full"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                            mass: 1
                        }}
                        onAnimationComplete={() => {
                            const card = refs.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <feature.icon className="size-8.5" />
                        <h3 className="text-base font-medium text-white">
                            {feature.title}
                        </h3>
                        <p className="text-gray-100 line-clamp-3 pb-2">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

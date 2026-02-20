import SectionTitle from "@/components/section-title";
import { CheckIcon, ZapIcon, SparklesIcon, BuildingIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function PricingPlans() {
    const ref = useRef([]);
    const data = [
        {
            icon: SparklesIcon,
            title: 'Starter',
            description: 'Perfect for individuals and side-projects.',
            credits: '50 Credits / month',
            buttonText: 'Start Free',
            features: [
                '1 Image ad = 1 Credit',
                'Basic aspect ratios',
                'Standard quality generation',
                'Community support'
            ],
        },
        {
            icon: ZapIcon,
            title: 'Pro',
            description: 'For growing e-commerce brands and creators.',
            credits: '500 Credits / month',
            mostPopular: true,
            buttonText: 'View Pricing',
            features: [
                '1 Video ad = 5 Credits',
                'All platform formats',
                'High resolution output',
                'Priority email support'
            ],
        },
        {
            icon: BuildingIcon,
            title: 'Agency',
            description: 'For marketing agencies scaling production.',
            credits: 'Custom Credits',
            buttonText: 'Contact Sales',
            features: [
                'Volume discount on credits',
                'Custom AI model training',
                'Multiple workspace seats',
                '24/7 dedicated support'
            ],
        },
    ];

    return (
        <section className="mt-32">
            <SectionTitle
                title="Simple, credit-based pricing"
                description="Pay only for what you generate. Image creation is cheap, video generation is premium."
            />

            <div className='mt-12 flex flex-wrap items-center justify-center gap-6'>
                {data.map((item, index) => (
                    <motion.div key={index} className={`group w-full max-w-80 p-6 rounded-xl hover:-translate-y-0.5 ${item.mostPopular ? 'glass border-primary/50 bg-white/5' : 'glass'}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                        ref={(el) => (ref.current[index] = el)}
                        onAnimationComplete={() => {
                            const card = ref.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <div className="flex items-center w-max ml-auto text-xs gap-2 glass rounded-full px-3 py-1">
                            <item.icon className='size-3.5' />
                            <span>{item.title}</span>
                        </div>
                        <h3 className='mt-4 text-2xl font-semibold text-white'>
                            {item.credits}
                        </h3>
                        <p className='text-gray-300 mt-3 text-sm'>{item.description}</p>
                        <button className={`mt-7 rounded-full font-medium transition active:scale-95 py-2.5 w-full ${item.mostPopular ? 'bg-white text-black hover:bg-gray-200' : 'glass hover:bg-white/20'}`}>
                            {item.buttonText}
                        </button>
                        <div className='mt-6 flex flex-col'>
                            {item.features.map((feature, idx) => (
                                <div key={idx} className='flex items-center gap-2 py-2 text-sm text-gray-200'>
                                    <div className='rounded-full glass border-0 p-1'>
                                        <CheckIcon className='size-3 text-white' strokeWidth={3} />
                                    </div>
                                    <p>{feature}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
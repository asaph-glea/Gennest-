import { motion } from "framer-motion";
import SectionTitle from "@/components/section-title";
import { ImagePlusIcon, UserIcon, LayoutTemplateIcon, Wand2Icon, VideoIcon } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Upload product image",
        description: "Start with a clean photo of your product.",
        icon: ImagePlusIcon,
    },
    {
        id: 2,
        title: "Upload model image",
        description: "Provide an image of the model or environment.",
        icon: UserIcon,
    },
    {
        id: 3,
        title: "Configuration",
        description: "Choose your aspect ratio and target platform.",
        icon: LayoutTemplateIcon,
    },
    {
        id: 4,
        title: "Generate ad image",
        description: "Get a professional ad image in seconds.",
        icon: Wand2Icon,
    },
    {
        id: 5,
        title: "Create video ad",
        description: "Optionally turn it into a video with one click.",
        icon: VideoIcon,
    }
];

export default function WorkflowSteps() {
    return (
        <section className="mt-32 relative wrapper">
            <SectionTitle
                title="How It Works"
                description="Go from raw images to professional ad creatives in five simple steps."
            />

            <motion.div className="relative mt-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <motion.div key={step.id} className="flex flex-col items-center text-center gap-4 glass p-6 rounded-2xl relative"
                                initial={{ y: 50, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: `${index * 0.1}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                            >
                                <div className="absolute -top-4 -left-4 size-8 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm">
                                    {step.id}
                                </div>
                                <div className="size-16 rounded-full bg-white/5 flex items-center justify-center mb-2">
                                    <Icon className="size-8 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold text-white">
                                    {step.title}
                                </h3>
                                <p className="text-gray-300 text-sm">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}

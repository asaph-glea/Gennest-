import SectionTitle from "@/components/section-title";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ProductPreview() {
    return (
        <section className="mt-32 relative wrapper">
            <SectionTitle
                title="Stunning results, instantly."
                description="See the difference Gennest makes. From raw product photos to campaign-ready creatives."
            />

            <motion.div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-16"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                {/* Before Image */}
                <div className="flex-1 flex flex-col gap-4 w-full max-w-md">
                    <p className="text-gray-400 font-medium uppercase tracking-wider text-sm text-center">Before (Raw Photo)</p>
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden glass border-white/10 p-2">
                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <Image src="/raw-product.png" alt="Raw Product" fill className="object-cover" />
                        </div>
                    </div>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex text-gray-500">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>

                {/* After Image */}
                <div className="flex-1 flex flex-col gap-4 w-full max-w-md">
                    <p className="text-white font-medium uppercase tracking-wider text-sm text-center">After (Gennest Magic)</p>
                    <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-primary/50 p-2 bg-gradient-to-br from-white/5 to-white/0 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <Image src="/final-ad.png" alt="Final Ad" fill className="object-cover" />
                        </div>
                        {/* Format Badges */}
                        <div className="absolute bottom-4 left-4 flex gap-2">
                            <span className="px-2 py-1 text-[10px] font-bold bg-black/50 backdrop-blur-md rounded border border-white/10 text-white">1:1</span>
                            <span className="px-2 py-1 text-[10px] font-bold bg-black/50 backdrop-blur-md rounded border border-white/10 text-white">4:5</span>
                            <span className="px-2 py-1 text-[10px] font-bold bg-black/50 backdrop-blur-md rounded border border-white/10 text-white">9:16</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

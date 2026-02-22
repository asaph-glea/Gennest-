export const metadata = {
    title: "Brand Kit - Gennest",
};

export default function BrandKitPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Brand Kit</h1>
                <p className="text-gray-400">Manage your brand colors, typography, and logos for consistent creatives.</p>
            </div>

            <div className="glass p-8 rounded-2xl border border-white/10 text-center">
                <div className="inline-flex size-14 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 items-center justify-center mb-4">
                    <span className="text-2xl">✨</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-2">Pro Feature</h2>
                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                    Upgrade to a Premium plan to define your specific brand kit and apply it automatically to all AI generations.
                </p>
                <button className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition rounded-xl text-white font-medium">
                    Upgrade to Pro
                </button>
            </div>
        </div>
    );
}

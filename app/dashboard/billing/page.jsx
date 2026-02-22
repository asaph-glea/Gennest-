import { auth } from "@clerk/nextjs/server";
import { getUserCreditsAndPlan } from "@/lib/actions/user.actions";

export const metadata = {
    title: "Billing & Credits - Gennest",
};

export default async function BillingPage() {
    const { userId } = await auth();
    let userDetails = { credits: 0, plan: 'FREE' };

    try {
        if (userId) {
            userDetails = await getUserCreditsAndPlan(userId);
        }
    } catch (e) {
        console.error(e);
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Billing & Credits</h1>
                <p className="text-gray-400">Manage your subscription plan and monitor credit usage.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Current Plan Card */}
                <div className="glass p-6 rounded-2xl border border-white/10 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full"></div>
                    <h3 className="text-lg font-medium text-gray-300 mb-1">Current Plan</h3>
                    <div className="flex items-baseline gap-2 mb-4">
                        <span className="text-3xl font-bold text-white">{userDetails.plan}</span>
                        {userDetails.plan === 'FREE' && (
                            <span className="text-sm font-medium text-gray-400">/ forever</span>
                        )}
                    </div>
                    {userDetails.plan === 'FREE' && (
                        <p className="text-sm text-gray-400 mb-6">Upgrade to Pro for more credits, faster generations, and brand kits.</p>
                    )}
                    <button className="mt-auto px-5 py-2.5 bg-white/10 hover:bg-white/20 transition rounded-xl text-white font-medium">
                        Change Plan
                    </button>
                </div>

                {/* Credits Card */}
                <div className="glass p-6 rounded-2xl border border-white/10 flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-3xl rounded-full"></div>
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-lg font-medium text-gray-300 mb-1">Available Credits</h3>
                            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                {userDetails.credits}
                            </span>
                        </div>
                    </div>

                    <div className="mt-auto">
                        <div className="w-full bg-black/50 rounded-full h-2 mb-2 overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                                style={{ width: `${Math.min((userDetails.credits / 100) * 100, 100)}%` }}
                            ></div>
                        </div>
                        <p className="text-xs text-gray-400 font-medium text-right mb-4">
                            Renews on {new Date(new Date().setMonth(new Date().getMonth() + 1)).toLocaleDateString()}
                        </p>

                        <button className="w-full px-5 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition rounded-xl text-white font-medium">
                            Buy More Credits
                        </button>
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mt-12 mb-6 border-b border-white/10 pb-4">Payment History</h3>
            <div className="flex flex-col items-center justify-center py-12 border border-white/10 border-dashed rounded-2xl bg-white/5">
                <p className="text-gray-400 text-sm">No payment history found.</p>
            </div>
        </div>
    );
}
